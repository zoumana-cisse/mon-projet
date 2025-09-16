const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');

// Dashboard du vendeur
const getDashboard = async (req, res) => {
  try {
    const sellerId = req.user.id;

    // Statistiques de base
    const totalProducts = await Product.countDocuments({ seller: sellerId });
    const activeProducts = await Product.countDocuments({ 
      seller: sellerId, 
      isAvailable: true 
    });
    
    // Commandes du vendeur
    const totalOrders = await Order.countDocuments({ 
      'items.seller': sellerId 
    });
    
    const pendingOrders = await Order.countDocuments({ 
      'items.seller': sellerId,
      status: 'pending'
    });
    
    const completedOrders = await Order.countDocuments({ 
      'items.seller': sellerId,
      status: 'delivered'
    });

    // Chiffre d'affaires
    const revenueResult = await Order.aggregate([
      { $match: { 'items.seller': sellerId, status: 'delivered' } },
      { $unwind: '$items' },
      { $match: { 'items.seller': sellerId } },
      { $group: { _id: null, total: { $sum: { $multiply: ['$items.price', '$items.quantity'] } } } }
    ]);

    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].total : 0;

    // Chiffre d'affaires du mois
    const currentMonth = new Date();
    currentMonth.setDate(1);
    currentMonth.setHours(0, 0, 0, 0);

    const monthlyRevenueResult = await Order.aggregate([
      { 
        $match: { 
          'items.seller': sellerId, 
          status: 'delivered',
          createdAt: { $gte: currentMonth }
        } 
      },
      { $unwind: '$items' },
      { $match: { 'items.seller': sellerId } },
      { $group: { _id: null, total: { $sum: { $multiply: ['$items.price', '$items.quantity'] } } } }
    ]);

    const monthlyRevenue = monthlyRevenueResult.length > 0 ? monthlyRevenueResult[0].total : 0;

    // Commandes récentes
    const recentOrders = await Order.find({ 'items.seller': sellerId })
      .populate('user', 'firstName lastName email')
      .populate('items.product', 'name images')
      .sort({ createdAt: -1 })
      .limit(5);

    // Produits les plus vendus
    const topProducts = await Order.aggregate([
      { $match: { 'items.seller': sellerId, status: 'delivered' } },
      { $unwind: '$items' },
      { $match: { 'items.seller': sellerId } },
      { $group: { 
        _id: '$items.product', 
        totalSold: { $sum: '$items.quantity' },
        totalRevenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } }
      }},
      { $lookup: {
        from: 'products',
        localField: '_id',
        foreignField: '_id',
        as: 'product'
      }},
      { $unwind: '$product' },
      { $project: {
        product: { name: 1, images: 1, price: 1 },
        totalSold: 1,
        totalRevenue: 1
      }},
      { $sort: { totalSold: -1 } },
      { $limit: 5 }
    ]);

    // Clients uniques
    const uniqueCustomers = await Order.distinct('user', { 
      'items.seller': sellerId 
    });

    res.json({
      success: true,
      data: {
        overview: {
          totalProducts,
          activeProducts,
          totalOrders,
          pendingOrders,
          completedOrders,
          totalRevenue,
          monthlyRevenue,
          uniqueCustomers: uniqueCustomers.length
        },
        recentOrders,
        topProducts
      }
    });

  } catch (error) {
    console.error('Erreur dashboard vendeur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du dashboard'
    });
  }
};

// Statistiques détaillées
const getStats = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const { period = '30d' } = req.query;

    // Calculer la date de début selon la période
    let startDate = new Date();
    switch (period) {
      case '7d':
        startDate.setDate(startDate.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(startDate.getDate() - 30);
        break;
      case '90d':
        startDate.setDate(startDate.getDate() - 90);
        break;
      case '1y':
        startDate.setFullYear(startDate.getFullYear() - 1);
        break;
    }

    // Ventes par jour
    const salesByDay = await Order.aggregate([
      { 
        $match: { 
          'items.seller': sellerId, 
          status: 'delivered',
          createdAt: { $gte: startDate }
        } 
      },
      { $unwind: '$items' },
      { $match: { 'items.seller': sellerId } },
      { $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        sales: { $sum: { $multiply: ['$items.price', '$items.quantity'] } },
        orders: { $sum: 1 }
      }},
      { $sort: { _id: 1 } }
    ]);

    // Ventes par catégorie
    const salesByCategory = await Order.aggregate([
      { 
        $match: { 
          'items.seller': sellerId, 
          status: 'delivered',
          createdAt: { $gte: startDate }
        } 
      },
      { $unwind: '$items' },
      { $match: { 'items.seller': sellerId } },
      { $lookup: {
        from: 'products',
        localField: 'items.product',
        foreignField: '_id',
        as: 'product'
      }},
      { $unwind: '$product' },
      { $group: {
        _id: '$product.category',
        sales: { $sum: { $multiply: ['$items.price', '$items.quantity'] } },
        quantity: { $sum: '$items.quantity' }
      }},
      { $sort: { sales: -1 } }
    ]);

    res.json({
      success: true,
      data: {
        salesByDay,
        salesByCategory,
        period
      }
    });

  } catch (error) {
    console.error('Erreur stats vendeur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des statistiques'
    });
  }
};

// Produits du vendeur
const getProducts = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const { page = 1, limit = 10, status, search } = req.query;

    const query = { seller: sellerId };
    
    if (status) {
      query.isAvailable = status === 'active';
    }
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Product.countDocuments(query);

    res.json({
      success: true,
      data: products,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    console.error('Erreur produits vendeur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des produits'
    });
  }
};

// Autres méthodes du contrôleur...
const getProductById = async (req, res) => {
  // Implementation...
};

const createProduct = async (req, res) => {
  // Implementation...
};

const updateProduct = async (req, res) => {
  // Implementation...
};

const deleteProduct = async (req, res) => {
  // Implementation...
};

const getOrders = async (req, res) => {
  // Implementation...
};

const getOrderById = async (req, res) => {
  // Implementation...
};

const updateOrderStatus = async (req, res) => {
  // Implementation...
};

const getAnalytics = async (req, res) => {
  // Implementation...
};

const getSalesReport = async (req, res) => {
  // Implementation...
};

const getProductStats = async (req, res) => {
  // Implementation...
};

const getCustomers = async (req, res) => {
  // Implementation...
};

const getNotifications = async (req, res) => {
  // Implementation...
};

const markNotificationAsRead = async (req, res) => {
  // Implementation...
};

const getSettings = async (req, res) => {
  // Implementation...
};

const updateSettings = async (req, res) => {
  // Implementation...
};

const getPayouts = async (req, res) => {
  // Implementation...
};

const requestPayout = async (req, res) => {
  // Implementation...
};

module.exports = {
  getDashboard,
  getStats,
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getOrders,
  getOrderById,
  updateOrderStatus,
  getAnalytics,
  getSalesReport,
  getProductStats,
  getCustomers,
  getNotifications,
  markNotificationAsRead,
  getSettings,
  updateSettings,
  getPayouts,
  requestPayout
};