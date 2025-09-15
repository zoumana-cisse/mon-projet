const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const bcrypt = require('bcryptjs');

/**
 * Dashboard admin - Récupère toutes les statistiques principales
 */
const getDashboard = async (req, res) => {
  try {
    // Statistiques de base
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    
    // Utilisateurs par rôle
    const usersByRole = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } }
    ]);
    
    // Produits par statut
    const productsByStatus = await Product.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    
    // Commandes par statut
    const ordersByStatus = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    
    // Revenus
    const revenueData = await Order.aggregate([
      { $match: { status: { $in: ['delivered', 'completed'] } } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);
    
    const monthlyRevenue = await Order.aggregate([
      { 
        $match: { 
          status: { $in: ['delivered', 'completed'] },
          createdAt: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) }
        } 
      },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);
    
    const weeklyRevenue = await Order.aggregate([
      { 
        $match: { 
          status: { $in: ['delivered', 'completed'] },
          createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
        } 
      },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);

    // Tendances (30 derniers jours)
    const trends = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
        }
      },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
            status: "$status"
          },
          count: { $sum: 1 },
          revenue: { $sum: "$total" }
        }
      },
      { $sort: { "_id.date": 1 } }
    ]);

    // Top vendeurs
    const topSellers = await Order.aggregate([
      { $match: { status: { $in: ['delivered', 'completed'] } } },
      { $unwind: '$items' },
      { $lookup: { from: 'products', localField: 'items.product', foreignField: '_id', as: 'product' } },
      { $unwind: '$product' },
      {
        $group: {
          _id: '$product.seller',
          totalSales: { $sum: '$items.totalPrice' },
          totalOrders: { $sum: 1 }
        }
      },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'seller' } },
      { $unwind: '$seller' },
      { $sort: { totalSales: -1 } },
      { $limit: 5 },
      {
        $project: {
          sellerName: { $concat: ['$seller.firstName', ' ', '$seller.lastName'] },
          sellerEmail: '$seller.email',
          totalSales: 1,
          totalOrders: 1
        }
      }
    ]);

    // Top produits
    const topProducts = await Order.aggregate([
      { $match: { status: { $in: ['delivered', 'completed'] } } },
      { $unwind: '$items' },
      { $lookup: { from: 'products', localField: 'items.product', foreignField: '_id', as: 'product' } },
      { $unwind: '$product' },
      {
        $group: {
          _id: '$items.product',
          productName: { $first: '$product.name' },
          totalSold: { $sum: '$items.quantity' },
          totalRevenue: { $sum: '$items.totalPrice' }
        }
      },
      { $sort: { totalSold: -1 } },
      { $limit: 5 }
    ]);

    // Activité récente
    const recentActivity = await Order.aggregate([
      { $sort: { createdAt: -1 } },
      { $limit: 10 },
      {
        $lookup: { from: 'users', localField: 'user', foreignField: '_id', as: 'userInfo' }
      },
      { $unwind: '$userInfo' },
      {
        $project: {
          type: 'order',
          message: { $concat: ['Nouvelle commande de ', '$userInfo.firstName', ' ', '$userInfo.lastName'] },
          amount: '$total',
          status: '$status',
          createdAt: '$createdAt',
          orderNumber: '$orderNumber'
        }
      }
    ]);

    const totalRevenue = revenueData[0]?.total || 0;
    const monthlyRevenueTotal = monthlyRevenue[0]?.total || 0;
    const weeklyRevenueTotal = weeklyRevenue[0]?.total || 0;

    res.json({
      success: true,
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue,
      monthlyRevenue: monthlyRevenueTotal,
      weeklyRevenue: weeklyRevenueTotal,
      totalCommission: totalRevenue * 0.05,
      usersByRole,
      productsByStatus,
      ordersByStatus,
      trends,
      topSellers,
      topProducts,
      recentActivity,
      // Données pour la compatibilité
      recentUsers: await User.find().sort({ createdAt: -1 }).limit(5).select('-password'),
      recentProducts: await Product.find().sort({ createdAt: -1 }).limit(5).populate('seller', 'firstName lastName email'),
      recentOrders: await Order.find().sort({ createdAt: -1 }).limit(5).populate('user', 'firstName lastName email').populate('items.product', 'name price')
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du dashboard admin:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du dashboard',
    });
  }
};

/**
 * Alias pour getDashboard (compatibilité)
 */
const getDashboardStats = async (req, res) => {
  return getDashboard(req, res);
};

/**
 * Récupère la liste des utilisateurs avec pagination et filtres
 */
const getUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const role = req.query.role || '';
    const skip = (page - 1) * limit;

    // Construction du filtre
    let filter = {};
    if (search) {
      filter.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    if (role) {
      filter.role = role;
    }

    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await User.countDocuments(filter);

    res.json({
      success: true,
      data: {
        data: users,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalItems: total,
          itemsPerPage: limit
        }
      }
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des utilisateurs',
    });
  }
};

/**
 * Récupère un utilisateur par ID
 */
const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'utilisateur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération de l\'utilisateur',
    });
  }
};

/**
 * Crée un nouvel utilisateur
 */
const createUser = async (req, res) => {
  try {
    const { firstName, lastName, email, password, role, phone } = req.body;

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Un utilisateur avec cet email existe déjà',
      });
    }

    // Créer l'utilisateur
    const user = new User({
      firstName,
      lastName,
      email,
      password,
      role: role || 'user',
      phone,
      isVerified: true // Les utilisateurs créés par admin sont automatiquement vérifiés
    });

    await user.save();

    // Retourner l'utilisateur sans le mot de passe
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(201).json({
      success: true,
      message: 'Utilisateur créé avec succès',
      data: userResponse
    });
  } catch (error) {
    console.error('Erreur lors de la création de l\'utilisateur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création de l\'utilisateur',
    });
  }
};

/**
 * Met à jour un utilisateur
 */
const updateUser = async (req, res) => {
  try {
    const { firstName, lastName, email, role, phone, isVerified } = req.body;
    
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    // Mettre à jour les champs
    if (firstName) user.firstName = firstName;
    if (lastName) user.lastName = lastName;
    if (email) user.email = email;
    if (role) user.role = role;
    if (phone !== undefined) user.phone = phone;
    if (isVerified !== undefined) user.isVerified = isVerified;

    await user.save();

    // Retourner l'utilisateur sans le mot de passe
    const userResponse = user.toObject();
    delete userResponse.password;

    res.json({
      success: true,
      message: 'Utilisateur mis à jour avec succès',
      data: userResponse
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour de l\'utilisateur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour de l\'utilisateur',
    });
  }
};

/**
 * Suspend un utilisateur
 */
const suspendUser = async (req, res) => {
  try {
    const { reason, duration } = req.body;
    
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    user.isSuspended = true;
    user.suspensionReason = reason;
    user.suspensionDate = new Date();
    if (duration) {
      user.suspensionEndDate = new Date(Date.now() + duration * 24 * 60 * 60 * 1000);
    }

    await user.save();

    res.json({
      success: true,
      message: 'Utilisateur suspendu avec succès',
      data: { userId: user._id, reason, duration }
    });
  } catch (error) {
    console.error('Erreur lors de la suspension de l\'utilisateur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suspension de l\'utilisateur',
    });
  }
};

/**
 * Réactive un utilisateur
 */
const reactivateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    user.isSuspended = false;
    user.suspensionReason = undefined;
    user.suspensionDate = undefined;
    user.suspensionEndDate = undefined;

    await user.save();

    res.json({
      success: true,
      message: 'Utilisateur réactivé avec succès',
      data: { userId: user._id }
    });
  } catch (error) {
    console.error('Erreur lors de la réactivation de l\'utilisateur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la réactivation de l\'utilisateur',
    });
  }
};

/**
 * Supprime un utilisateur
 */
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    // Ne pas permettre la suppression de l'admin principal
    if (user.role === 'admin' && user.email === 'admin@africa-export.com') {
      return res.status(403).json({
        success: false,
        message: 'Impossible de supprimer l\'administrateur principal',
      });
    }

    await User.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Utilisateur supprimé avec succès',
    });
  } catch (error) {
    console.error('Erreur lors de la suppression de l\'utilisateur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression de l\'utilisateur',
    });
  }
};

/**
 * Récupère la liste des produits avec pagination et filtres
 */
const getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const status = req.query.status || '';
    const category = req.query.category || '';
    const skip = (page - 1) * limit;

    // Construction du filtre
    let filter = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    if (status) {
      filter.status = status;
    }
    if (category) {
      filter.category = category;
    }

    const products = await Product.find(filter)
      .populate('seller', 'firstName lastName email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments(filter);

    res.json({
      success: true,
      data: {
        data: products,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalItems: total,
          itemsPerPage: limit
        }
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

/**
 * Met à jour un produit
 */
const updateProduct = async (req, res) => {
  try {
    const { name, description, price, category, status, images } = req.body;
    
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé',
      });
    }

    // Mettre à jour les champs
    if (name) product.name = name;
    if (description) product.description = description;
    if (price) product.price = price;
    if (category) product.category = category;
    if (status) product.status = status;
    if (images) product.images = images;

    await product.save();

    res.json({
      success: true,
      message: 'Produit mis à jour avec succès',
      data: product
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du produit',
    });
  }
};

/**
 * Approuve un produit
 */
const approveProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé',
      });
    }

    product.status = 'approved';
    await product.save();

    res.json({
      success: true,
      message: 'Produit approuvé avec succès',
      data: product
    });
  } catch (error) {
    console.error('Erreur lors de l\'approbation du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'approbation du produit',
    });
  }
};

/**
 * Récupère la liste des commandes avec pagination et filtres
 */
const getOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const status = req.query.status || '';
    const skip = (page - 1) * limit;

    // Construction du filtre
    let filter = {};
    if (search) {
      filter.$or = [
        { orderNumber: { $regex: search, $options: 'i' } }
      ];
    }
    if (status) {
      filter.status = status;
    }

    const orders = await Order.find(filter)
      .populate('user', 'firstName lastName email')
      .populate('items.product', 'name price images')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Order.countDocuments(filter);

    res.json({
      success: true,
      data: {
        data: orders,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalItems: total,
          itemsPerPage: limit
        }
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

/**
 * Récupère une commande par ID
 */
const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'firstName lastName email phone')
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

/**
 * Refuse une commande
 */
const refuseOrder = async (req, res) => {
  try {
    const { reason } = req.body;
    
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée',
      });
    }

    order.status = 'refused';
    order.refusalReason = reason;
    await order.save();

    res.json({
      success: true,
      message: 'Commande refusée avec succès',
      data: { orderId: order._id, reason }
    });
  } catch (error) {
    console.error('Erreur lors du refus de la commande:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors du refus de la commande',
    });
  }
};

/**
 * Crée un litige
 */
const createDispute = async (req, res) => {
  try {
    const { orderId, reason, description } = req.body;

    // Vérifier que la commande existe
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée',
      });
    }

    // Créer le litige (structure simplifiée)
    const dispute = {
      id: 'dispute_' + Date.now(),
      orderId,
      reason,
      description,
      status: 'open',
      createdAt: new Date(),
      createdBy: req.user.id
    };

    res.status(201).json({
      success: true,
      message: 'Litige créé avec succès',
      data: dispute
    });
  } catch (error) {
    console.error('Erreur lors de la création du litige:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création du litige',
    });
  }
};

/**
 * Résout un litige
 */
const resolveDispute = async (req, res) => {
  try {
    const { resolution, adminNotes } = req.body;
    const orderId = req.params.orderId;

    // Vérifier que la commande existe
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée',
      });
    }

    // Résoudre le litige (structure simplifiée)
    const dispute = {
      id: 'dispute_' + Date.now(),
      orderId,
      resolution,
      adminNotes,
      status: 'resolved',
      resolvedAt: new Date(),
      resolvedBy: req.user.id
    };

    res.json({
      success: true,
      message: 'Litige résolu avec succès',
      data: dispute
    });
  } catch (error) {
    console.error('Erreur lors de la résolution du litige:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la résolution du litige',
    });
  }
};

/**
 * Génère une facture pour une commande
 */
const generateInvoice = async (req, res) => {
  try {
    const orderId = req.params.orderId;
    
    const order = await Order.findById(orderId)
      .populate('user', 'firstName lastName email')
      .populate('items.product', 'name price');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée',
      });
    }

    // Générer la facture (structure simplifiée)
    const invoice = {
      id: 'INV-' + Date.now(),
      orderId,
      orderNumber: order.orderNumber,
      customer: {
        name: `${order.user.firstName} ${order.user.lastName}`,
        email: order.user.email
      },
      items: order.items,
      subtotal: order.subtotal,
      tax: order.tax || 0,
      total: order.total,
      createdAt: new Date(),
      status: 'generated'
    };

    res.json({
      success: true,
      message: 'Facture générée avec succès',
      data: invoice
    });
  } catch (error) {
    console.error('Erreur lors de la génération de la facture:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la génération de la facture',
    });
  }
};

/**
 * Récupère les paramètres de l'application
 */
const getSettings = async (req, res) => {
  try {
    // Paramètres par défaut (dans un vrai projet, ceci viendrait de la base de données)
    const settings = {
      general: {
        siteName: 'Africa Export',
        siteDescription: 'Marketplace africain',
        currency: 'XOF',
        timezone: 'Africa/Dakar',
        language: 'fr'
      },
      business: {
        commissionRate: 0.05,
        minOrderAmount: 1000,
        maxOrderAmount: 1000000,
        supportedCountries: ['SN', 'ML', 'CI', 'BF', 'NE', 'MR', 'GM', 'GN']
      },
      security: {
        sessionTimeout: 30,
        maxLoginAttempts: 5,
        passwordMinLength: 8,
        twoFactorEnabled: false
      },
      notifications: {
        emailEnabled: true,
        smsEnabled: false,
        pushEnabled: true
      }
    };

    res.json({
      success: true,
      data: settings
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des paramètres:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des paramètres',
    });
  }
};

/**
 * Met à jour les paramètres de l'application
 */
const updateSettings = async (req, res) => {
  try {
    const { category, settings } = req.body;

    // Dans un vrai projet, sauvegarder en base de données
    console.log(`Mise à jour des paramètres ${category}:`, settings);

    res.json({
      success: true,
      message: `Paramètres ${category} mis à jour avec succès`,
      data: settings
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour des paramètres:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour des paramètres',
    });
  }
};

module.exports = {
  getDashboard,
  getDashboardStats,
  getUsers,
  getUser,
  createUser,
  updateUser,
  suspendUser,
  reactivateUser,
  deleteUser,
  getProducts,
  updateProduct,
  approveProduct,
  getOrders,
  getOrder,
  refuseOrder,
  createDispute,
  resolveDispute,
  generateInvoice,
  getSettings,
  updateSettings,
};