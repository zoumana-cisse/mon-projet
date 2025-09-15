const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

// Dashboard vendeur
const getDashboardStats = async (req, res) => {
  try {
    const sellerId = req.user.id;

    // Statistiques de base
    const totalProducts = await Product.countDocuments({ seller: sellerId });
    const activeProducts = await Product.countDocuments({ seller: sellerId, isAvailable: true });
    const pendingProducts = await Product.countDocuments({ seller: sellerId, status: 'pending' });

    // Commandes (utiliser la structure correcte avec items.seller)
    const totalOrders = await Order.countDocuments({ 'items.seller': sellerId });
    const pendingOrders = await Order.countDocuments({ 
      'items.seller': sellerId,
      status: 'pending'
    });
    const deliveredOrders = await Order.countDocuments({ 
      'items.seller': sellerId,
      status: 'delivered'
    });
    const processingOrders = await Order.countDocuments({ 
      'items.seller': sellerId,
      status: 'processing'
    });

    // Revenus
    const revenueData = await Order.aggregate([
      {
        $match: {
          'items.seller': sellerId,
          status: 'delivered'
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$totalAmount' },
          monthly: {
            $sum: {
              $cond: [
                { $gte: ['$createdAt', new Date(new Date().getFullYear(), new Date().getMonth(), 1)] },
                '$totalAmount',
                0
              ]
            }
          }
        }
      }
    ]);

    const totalRevenue = revenueData[0]?.total || 0;
    const monthlyRevenue = revenueData[0]?.monthly || 0;

    // Clients uniques
    const uniqueCustomers = await Order.distinct('user', {
      'items.seller': sellerId
    });

    // Produits récents
    const recentProducts = await Product.find({ seller: sellerId })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('seller', 'firstName lastName email');

    // Commandes récentes
    const recentOrders = await Order.find({
      'items.seller': sellerId
    })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('user', 'firstName lastName email')
      .populate('items.product', 'name price images');

    // Alertes
    const alerts = [];
    if (pendingProducts > 0) {
      alerts.push({
        type: 'info',
        message: `${pendingProducts} produit(s) en attente d'approbation`,
        action: 'Vérifier les produits'
      });
    }
    if (pendingOrders > 0) {
      alerts.push({
        type: 'warning',
        message: `${pendingOrders} commande(s) en attente de traitement`,
        action: 'Traiter les commandes'
      });
    }

    // Ventes par catégorie (simulation)
    const categorySales = [
      { name: 'Électronique', amount: monthlyRevenue * 0.4, count: Math.floor(totalOrders * 0.4) },
      { name: 'Vêtements', amount: monthlyRevenue * 0.3, count: Math.floor(totalOrders * 0.3) },
      { name: 'Maison', amount: monthlyRevenue * 0.2, count: Math.floor(totalOrders * 0.2) },
      { name: 'Autres', amount: monthlyRevenue * 0.1, count: Math.floor(totalOrders * 0.1) }
    ];

    res.json({
      success: true,
      products: {
        total: totalProducts,
        active: activeProducts,
        pending: pendingProducts
      },
      orders: {
        total: totalOrders,
        pending: pendingOrders,
        recent: recentOrders.length
      },
      revenue: {
        total: totalRevenue,
        monthly: monthlyRevenue
      },
      customers: uniqueCustomers.length,
      inventory: {
        total: totalProducts,
        lowStock: Math.floor(totalProducts * 0.1) // Simulation
      },
      performance: {
        rating: 4.2 // Simulation
      },
      alerts,
      recentProducts,
      recentOrders,
      categorySales
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du dashboard vendeur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du dashboard',
    });
  }
};

// Gestion des produits
const getProduct = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const product = await Product.findOne({ _id: req.params.id, seller: sellerId });
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé',
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du produit',
    });
  }
};

const getProducts = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const { page = 1, limit = 10, status, search } = req.query;
    const query = { seller: sellerId };

    if (status) query.status = status;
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
    console.error('Erreur lors de la récupération des produits:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des produits',
    });
  }
};

const createProduct = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const productData = {
      ...req.body,
      seller: sellerId
    };

    const product = new Product(productData);
    await product.save();

    res.status(201).json({
      success: true,
      message: 'Produit créé avec succès',
      data: product
    });
  } catch (error) {
    console.error('Erreur lors de la création du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création du produit',
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const product = await Product.findOne({ _id: req.params.id, seller: sellerId });
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé',
      });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      message: 'Produit mis à jour avec succès',
      data: updatedProduct,
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du produit',
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const product = await Product.findOne({ _id: req.params.id, seller: sellerId });
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé',
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Produit supprimé avec succès',
    });
  } catch (error) {
    console.error('Erreur lors de la suppression du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression du produit',
    });
  }
};

// Gestion des commandes
const getOrder = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const sellerProducts = await Product.find({ seller: sellerId }).select('_id');
    const productIds = sellerProducts.map(p => p._id);

    const order = await Order.findOne({ 
      _id: req.params.id, 
      'items.product': { $in: productIds } 
    })
      .populate('user', 'firstName lastName email')
      .populate('items.product', 'name price images');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée',
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    console.error('Erreur lors de la récupération de la commande:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération de la commande',
    });
  }
};

const getOrders = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const sellerProducts = await Product.find({ seller: sellerId }).select('_id');
    const productIds = sellerProducts.map(p => p._id);

    const { page = 1, limit = 10, status, search } = req.query;
    const query = { 'items.product': { $in: productIds } };

    if (status) query.status = status;
    if (search) {
      query.$or = [
        { orderNumber: { $regex: search, $options: 'i' } }
      ];
    }

    const orders = await Order.find(query)
      .populate('user', 'firstName lastName email')
      .populate('items.product', 'name price images')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Order.countDocuments(query);

    res.json({
      success: true,
      data: orders,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des commandes:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des commandes',
    });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const { status } = req.body;

    const sellerProducts = await Product.find({ seller: sellerId }).select('_id');
    const productIds = sellerProducts.map(p => p._id);

    const order = await Order.findOne({ 
      _id: req.params.id, 
      'items.product': { $in: productIds } 
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée',
      });
    }

    order.status = status;
    await order.save();

    res.json({
      success: true,
      message: 'Statut de la commande mis à jour avec succès',
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du statut:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du statut',
    });
  }
};

module.exports = {
  getDashboardStats,
  getProduct,
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getOrder,
  getOrders,
  updateOrderStatus
};
