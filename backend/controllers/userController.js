const { validationResult } = require('express-validator');
const mongoose = require('mongoose');
const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');

/**
 * @swagger
 * /api/users/profile:
 *   get:
 *     summary: Récupérer le profil de l'utilisateur connecté
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profil de l'utilisateur
 */
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du profil:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du profil',
    });
  }
};

/**
 * @swagger
 * /api/users/profile:
 *   put:
 *     summary: Mettre à jour le profil de l'utilisateur
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               phone:
 *                 type: string
 *               company:
 *                 type: string
 *               address:
 *                 type: object
 *     responses:
 *       200:
 *         description: Profil mis à jour avec succès
 */
const updateProfile = async (req, res) => {
  try {
    const {
      firstName, lastName, phone, company, address, payoutInfo,
    } = req.body;

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Utilisateur non trouvé' });
    }

    // Mettre à jour les champs
    if (firstName) user.firstName = firstName;
    if (lastName) user.lastName = lastName;
    if (phone) user.phone = phone;
    if (user.role === 'seller') {
      if (company) user.company = company;
      if (payoutInfo) user.payoutInfo = payoutInfo;
    }
    if (address) user.address = address;

    await user.save();

    const updatedUser = await User.findById(req.user.id).select('-password');

    res.json({
      success: true,
      message: 'Profil mis à jour avec succès',
      data: updatedUser,
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du profil:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de la mise à jour du profil' });
  }
};

/**
 * @swagger
 * /api/users/profile/avatar:
 *   post:
 *     summary: Mettre à jour l'avatar de l'utilisateur
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               avatar:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Avatar mis à jour avec succès
 */
const updateAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Aucune image fournie',
      });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    // En production, uploader l'image vers Cloudinary
    user.avatar = req.file.path;
    await user.save();

    const updatedUser = await User.findById(req.user.id).select('-password');

    res.json({
      success: true,
      message: 'Avatar mis à jour avec succès',
      data: updatedUser,
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour de l\'avatar:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour de l\'avatar',
    });
  }
};

/**
 * @swagger
 * /api/users/profile/password:
 *   put:
 *     summary: Changer le mot de passe
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - currentPassword
 *               - newPassword
 *             properties:
 *               currentPassword:
 *                 type: string
 *               newPassword:
 *                 type: string
 *     responses:
 *       200:
 *         description: Mot de passe changé avec succès
 */
const changePassword = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    // Vérifier l'ancien mot de passe
    const isPasswordValid = await user.comparePassword(currentPassword);
    if (!isPasswordValid) {
      return res.status(400).json({
        success: false,
        message: 'Mot de passe actuel incorrect',
      });
    }

    // Mettre à jour le nouveau mot de passe
    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Mot de passe changé avec succès',
    });
  } catch (error) {
    console.error('Erreur lors du changement de mot de passe:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors du changement de mot de passe',
    });
  }
};

/**
 * @swagger
 * /api/users/dashboard:
 *   get:
 *     summary: Récupérer les statistiques du tableau de bord utilisateur
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Statistiques du tableau de bord
 */
const getDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    // Statistiques des commandes
    const totalOrders = await Order.countDocuments({ user: userId });
    const pendingOrders = await Order.countDocuments({
      user: userId,
      status: 'pending',
    });
    const completedOrders = await Order.countDocuments({
      user: userId,
      status: 'delivered',
    });

    // Montant total dépensé
    const totalSpent = await Order.aggregate([
      { $match: { user: userId, status: 'delivered' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);

    // Commandes récentes
    const recentOrders = await Order.find({ user: userId })
      .populate('items.product', 'name images')
      .populate('items.seller', 'firstName lastName company')
      .sort({ createdAt: -1 })
      .limit(5);

    // Produits favoris (basé sur les achats)
    const favoriteProducts = await Order.aggregate([
      { $match: { user: userId } },
      { $unwind: '$items' },
      { $group: { _id: '$items.product', count: { $sum: '$items.quantity' } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
      {
        $lookup:
          {
            from: 'products',
            localField: '_id',
            foreignField: '_id',
            as: 'product',
          },
      },
      { $unwind: '$product' },
      { $project: { name: '$product.name', images: '$product.images', count: 1 } },
    ]);

    res.json({
      success: true,
      data: {
        orders: {
          total: totalOrders,
          pending: pendingOrders,
          completed: completedOrders,
        },
        totalSpent: totalSpent[0]?.total || 0,
        recentOrders,
        favoriteProducts,
      },
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du tableau de bord:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du tableau de bord',
    });
  }
};

/**
 * @swagger
 * /api/users/seller/dashboard:
 *   get:
 *     summary: Récupérer les statistiques du tableau de bord vendeur
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Statistiques du tableau de bord vendeur
 */
const getSellerDashboard = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    // Statistiques des produits
    const totalProducts = await Product.countDocuments({ seller: sellerId });
    const availableProducts = await Product.countDocuments({
      seller: sellerId,
      isAvailable: true,
    });
    const outOfStockProducts = await Product.countDocuments({
      seller: sellerId,
      stock: 0,
    });
    const pendingProducts = await Product.countDocuments({
      seller: sellerId,
      status: 'pending',
    });

    // Statistiques des commandes
    const totalOrders = await Order.countDocuments({ 'items.seller': sellerId });
    const pendingOrders = await Order.countDocuments({
      'items.seller': sellerId,
      status: 'pending',
    });
    const processingOrders = await Order.countDocuments({
      'items.seller': sellerId,
      status: 'processing',
    });
    const deliveredOrders = await Order.countDocuments({
      'items.seller': sellerId,
      status: 'delivered',
    });

    // Commandes récentes (30 derniers jours)
    const recentOrdersCount = await Order.countDocuments({
      'items.seller': sellerId,
      createdAt: { $gte: thirtyDaysAgo },
    });

    // Chiffre d'affaires
    const revenueData = await Order.aggregate([
      { $match: { 'items.seller': sellerId, status: 'delivered' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' }, count: { $sum: 1 } } }
    ]);

    const totalRevenue = revenueData[0]?.total || 0;
    const completedOrders = revenueData[0]?.count || 0;

    // Chiffre d'affaires des 30 derniers jours
    const recentRevenueData = await Order.aggregate([
      { 
        $match: { 
          'items.seller': sellerId, 
          status: 'delivered',
          createdAt: { $gte: thirtyDaysAgo }
        } 
      },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    const recentRevenue = recentRevenueData[0]?.total || 0;

    // Produits les plus vendus
    const topProducts = await Order.aggregate([
      { $match: { 'items.seller': sellerId } },
      { $unwind: '$items' },
      { $match: { 'items.seller': sellerId } },
      { $group: { _id: '$items.product', totalSold: { $sum: '$items.quantity' } } },
      { $sort: { totalSold: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: 'products',
          localField: '_id',
          foreignField: '_id',
          as: 'product',
        },
      },
      { $unwind: '$product' },
      { 
        $project: { 
          name: '$product.name', 
          images: '$product.images', 
          totalSold: 1,
          price: '$product.price'
        } 
      },
    ]);

    // Commandes récentes détaillées
    const recentOrders = await Order.find({ 'items.seller': sellerId })
      .populate('items.product', 'name images')
      .populate('user', 'firstName lastName email')
      .sort({ createdAt: -1 })
      .limit(10);

    // Statistiques par statut de produit
    const productsByStatus = await Product.aggregate([
      { $match: { seller: sellerId } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Statistiques par statut de commande
    const ordersByStatus = await Order.aggregate([
      { $match: { 'items.seller': sellerId } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Évolution des ventes (7 derniers jours)
    const salesEvolution = await Order.aggregate([
      {
        $match: {
          'items.seller': sellerId,
          status: 'delivered',
          createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
          },
          total: { $sum: '$totalAmount' },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Clients uniques
    const uniqueCustomers = await Order.distinct('user', { 'items.seller': sellerId });

    // Moyenne des commandes
    const averageOrderValue = completedOrders > 0 ? totalRevenue / completedOrders : 0;

    // Alertes pour le vendeur
    const alerts = [];
    if (pendingProducts > 0) {
      alerts.push({
        type: 'info',
        message: `${pendingProducts} produit(s) en attente d'approbation`,
        action: 'Voir mes produits'
      });
    }
    if (outOfStockProducts > 0) {
      alerts.push({
        type: 'warning',
        message: `${outOfStockProducts} produit(s) en rupture de stock`,
        action: 'Gérer le stock'
      });
    }
    if (pendingOrders > 0) {
      alerts.push({
        type: 'success',
        message: `${pendingOrders} commande(s) en attente`,
        action: 'Traiter les commandes'
      });
    }

    res.json({
      success: true,
      data: {
        // Statistiques produits
        products: {
          total: totalProducts,
          available: availableProducts,
          outOfStock: outOfStockProducts,
          pending: pendingProducts,
        },
        
        // Statistiques commandes
        orders: {
          total: totalOrders,
          pending: pendingOrders,
          processing: processingOrders,
          delivered: deliveredOrders,
          recent: recentOrdersCount,
        },
        
        // Financier
        revenue: totalRevenue,
        recentRevenue,
        completedOrders,
        averageOrderValue,
        
        // Clients
        customers: uniqueCustomers.length,
        
        // Données détaillées
        topProducts,
        recentOrders,
        
        // Répartitions
        productsByStatus: productsByStatus.reduce((acc, item) => {
          acc[item._id] = item.count;
          return acc;
        }, {}),
        
        ordersByStatus: ordersByStatus.reduce((acc, item) => {
          acc[item._id] = item.count;
          return acc;
        }, {}),
        
        // Évolution
        salesEvolution,
        
        // Alertes
        alerts,
      },
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du tableau de bord vendeur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du tableau de bord vendeur',
    });
  }
};

/**
 * @swagger
 * /api/users/admin/all:
 *   get:
 *     summary: Récupérer tous les utilisateurs (admin)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: role
 *         schema:
 *           type: string
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Liste de tous les utilisateurs
 */
const getAllUsers = async (req, res) => {
  try {
    const {
      page = 1, limit = 20, role, search,
    } = req.query;
    const skip = (page - 1) * limit;

    const filter = {};
    if (role) filter.role = role;
    if (search) {
      filter.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await User.countDocuments(filter);
    const pages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: users,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages,
      },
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
 * @swagger
 * /api/users/admin/{id}:
 *   put:
 *     summary: Mettre à jour un utilisateur (admin)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               role:
 *                 type: string
 *               isVerified:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Utilisateur mis à jour avec succès
 */
const updateUser = async (req, res) => {
  try {
    const { role, isVerified } = req.body;

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    if (role) user.role = role;
    if (typeof isVerified === 'boolean') user.isVerified = isVerified;

    await user.save();

    const updatedUser = await User.findById(req.params.id).select('-password');

    res.json({
      success: true,
      message: 'Utilisateur mis à jour avec succès',
      data: updatedUser,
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
 * @swagger
 * /api/users/admin/{id}/role:
 *   put:
 *     summary: Mettre à jour le rôle d\'un utilisateur (admin)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - role
 *             properties:
 *               role:
 *                 type: string
 *                 enum: [user, seller, admin]
 *     responses:
 *       200:
 *         description: Rôle de l\'utilisateur mis à jour avec succès
 */
const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    user.role = role;
    await user.save();

    const updatedUser = await User.findById(req.params.id).select('-password');

    res.json({
      success: true,
      message: 'Rôle de l\'utilisateur mis à jour avec succès',
      data: updatedUser,
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du rôle de l\'utilisateur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du rôle de l\'utilisateur',
    });
  }
};

const getUserById = async (req, res) => {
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
      data: user,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'utilisateur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération de l\'utilisateur',
    });
  }
};

const deleteUser = async (req, res) => {
  // ... existing deleteUser function
};

/**
 * @swagger
 * /api/users/request-seller:
 *   post:
 *     summary: Permet à un utilisateur de demander le rôle de vendeur
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Demande envoyée avec succès
 */
const requestSellerRole = async (req, res) => {
  // ... existing requestSellerRole function
};

const getSpendingByCategory = async (req, res) => {
  try {
    const userId = req.user.id;
    const spendingData = await Order.aggregate([
      { $match: { user: new mongoose.Types.ObjectId(userId), status: { $in: ['delivered', 'completed'] } } },
      { $unwind: '$items' },
      {
        $lookup: {
          from: 'products',
          localField: 'items.product',
          foreignField: '_id',
          as: 'productInfo',
        },
      },
      { $unwind: '$productInfo' },
      {
        $group: {
          _id: '$productInfo.category',
          totalSpent: { $sum: '$items.totalPrice' },
        },
      },
      {
        $project: {
          name: '$_id',
          value: '$totalSpent',
          _id: 0,
        },
      },
    ]);
    res.json({ success: true, data: spendingData });
  } catch (error) {
    console.error('Erreur lors de la récupération des dépenses:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  updateAvatar,
  changePassword,
  getDashboard,
  getSellerDashboard,
  getAllUsers,
  getUserById,
  updateUser,
  updateUserRole,
  deleteUser,
  requestSellerRole,
  getSpendingByCategory,
};
