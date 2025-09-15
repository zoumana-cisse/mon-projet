const { validationResult } = require('express-validator');
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const NotificationService = require('../services/notificationService');

/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Récupérer les commandes de l'utilisateur
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Numéro de page
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Nombre d'éléments par page
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *         description: Filtrer par statut
 *     responses:
 *       200:
 *         description: Liste des commandes
 */
const getUserOrders = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const skip = (page - 1) * limit;

    const filter = { user: req.user.id };
    if (status) {
      filter.status = status;
    }

    const orders = await Order.find(filter)
      .populate('items.product', 'name images price')
      .populate('seller', 'firstName lastName company')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Order.countDocuments(filter);
    const pages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: orders,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages,
      },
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
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Récupérer une commande par ID
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la commande
 *     responses:
 *       200:
 *         description: Détails de la commande
 *       404:
 *         description: Commande non trouvée
 */
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.product', 'name images price stock unit')
      .populate('user', 'firstName lastName email phone')
      .populate('seller', 'firstName lastName company phone email');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée',
      });
    }

    // Vérifier que l'utilisateur peut voir cette commande
    if (order.user._id.toString() !== req.user.id
        && order.seller._id.toString() !== req.user.id
        && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'êtes pas autorisé à voir cette commande',
      });
    }

    res.json({
      success: true,
      data: order,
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
 * @swagger
 * /api/orders:
 *   post:
 *     summary: Créer une nouvelle commande
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - items
 *               - shippingAddress
 *             properties:
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     product:
 *                       type: string
 *                     quantity:
 *                       type: number
 *               shippingAddress:
 *                 type: object
 *               paymentMethod:
 *                 type: string
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Commande créée avec succès
 *       400:
 *         description: Données invalides
 */
const createOrder = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const {
      items, shippingAddress, paymentMethod, notes,
    } = req.body;

    // Vérifier que les produits existent et sont disponibles
    const orderItems = [];
    let totalAmount = 0;
    const sellerIds = new Set();

    for (const item of items) {
      const product = await Product.findById(item.product);

      if (!product) {
        return res.status(400).json({
          success: false,
          message: `Produit ${item.product} non trouvé`,
        });
      }

      if (!product.isAvailable || product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Stock insuffisant pour ${product.name}`,
        });
      }

      const itemTotal = product.price * item.quantity;
      totalAmount += itemTotal;
      sellerIds.add(product.seller.toString());

      orderItems.push({
        product: product._id,
        seller: product.seller,
        quantity: item.quantity,
        unitPrice: product.price,
        totalPrice: itemTotal,
        unit: product.unit || 'unité',
      });
    }

    // Vérifier que tous les produits appartiennent au même vendeur
    if (sellerIds.size > 1) {
      return res.status(400).json({
        success: false,
        message: 'Tous les produits doivent appartenir au même vendeur',
      });
    }

    const sellerId = Array.from(sellerIds)[0];

    // Calculer la commission (10%)
    const commissionRate = 0.1;
    const commissionAmount = totalAmount * commissionRate;

    // Créer la commande
    const order = new Order({
      user: req.user.id,
      items: orderItems,
      subtotal: totalAmount,
      totalAmount,
      commissionAmount, // Ajout de la commission
      shippingAddress,
      paymentMethod: paymentMethod || 'orange_money',
      notes,
      status: 'pending',
    });

    await order.save();

    // Mettre à jour le stock des produits
    for (const item of items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    const populatedOrder = await Order.findById(order._id)
      .populate('items.product', 'name images price')
      .populate('user', 'firstName lastName email')
      .populate('seller', 'firstName lastName company');

    // Créer une notification automatique pour le vendeur
    await NotificationService.createOrderNotification(
      order._id,
      req.user.id,
      sellerId,
      totalAmount,
    );

    // Notification Socket.io en temps réel pour le vendeur
    const { io } = require('../server');
    io.to(sellerId).emit('newOrder', {
      orderId: order._id,
      orderNumber: order.orderNumber,
      totalAmount: order.totalAmount,
      currency: order.currency,
    });

    // Notification Socket.io en temps réel pour l'admin
    io.to('admin').emit('newOrder', {
      orderId: order._id,
      orderNumber: order.orderNumber,
      totalAmount: order.totalAmount,
      currency: order.currency,
    });

    // Notification en base de données pour l'admin
    const adminUser = await User.findOne({ role: 'admin' });
    if (adminUser) {
      await NotificationService.createOrderNotification(
        order._id,
        req.user.id,
        adminUser._id,
        totalAmount,
      );
    }

    res.status(201).json({
      success: true,
      message: 'Commande créée avec succès',
      data: populatedOrder,
    });
  } catch (error) {
    console.error('Erreur lors de la création de la commande:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création de la commande',
    });
  }
};

/**
 * @swagger
 * /api/orders/{id}/status:
 *   put:
 *     summary: Mettre à jour le statut d'une commande
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la commande
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, confirmed, processing, shipped, delivered, cancelled]
 *               trackingNumber:
 *                 type: string
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Statut mis à jour avec succès
 *       403:
 *         description: Non autorisé
 */
const updateOrderStatus = async (req, res) => {
  try {
    const { status, trackingNumber, notes } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée',
      });
    }

    // Vérifier les autorisations
    if (req.user.role === 'admin' || order.seller.toString() === req.user.id) {
      // Le vendeur ou l'admin peut mettre à jour le statut
      order.status = status;
      if (trackingNumber) order.trackingNumber = trackingNumber;
      if (notes) order.sellerNotes = notes;
    } else if (order.user.toString() === req.user.id) {
      // L'acheteur peut seulement annuler sa commande
      if (status === 'cancelled' && order.status === 'pending') {
        order.status = status;
        if (notes) order.userNotes = notes;
      } else {
        return res.status(403).json({
          success: false,
          message: 'Vous ne pouvez que annuler votre commande',
        });
      }
    } else {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'êtes pas autorisé à modifier cette commande',
      });
    }

    await order.save();

    // Créer une notification de changement de statut pour l'acheteur
    const sellerId = order.items[0].seller;
    await NotificationService.createStatusNotification(
      order._id,
      sellerId,
      order.user,
      status,
      order.orderNumber,
    );

    const updatedOrder = await Order.findById(req.params.id)
      .populate('items.product', 'name images price')
      .populate('user', 'firstName lastName email')
      .populate('seller', 'firstName lastName company');

    res.json({
      success: true,
      message: 'Statut de la commande mis à jour avec succès',
      data: updatedOrder,
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du statut:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du statut',
    });
  }
};

/**
 * @swagger
 * /api/orders/seller:
 *   get:
 *     summary: Récupérer les commandes du vendeur
 *     tags: [Orders]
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
 *         name: status
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Liste des commandes du vendeur
 */
const getSellerOrders = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const skip = (page - 1) * limit;

    const filter = { seller: req.user.id };
    if (status) {
      filter.status = status;
    }

    const orders = await Order.find(filter)
      .populate('items.product', 'name images price')
      .populate('user', 'firstName lastName email phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Order.countDocuments(filter);
    const pages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: orders,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages,
      },
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des commandes du vendeur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des commandes du vendeur',
    });
  }
};

/**
 * @swagger
 * /api/orders/admin:
 *   get:
 *     summary: Récupérer toutes les commandes (admin)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste de toutes les commandes
 */
const getAllOrders = async (req, res) => {
  try {
    const {
      page = 1, limit = 20, status, seller, user,
    } = req.query;
    const skip = (page - 1) * limit;

    const filter = {};
    if (status) filter.status = status;
    if (seller) filter.seller = seller;
    if (user) filter.user = user;

    const orders = await Order.find(filter)
      .populate('items.product', 'name images price')
      .populate('user', 'firstName lastName email')
      .populate('seller', 'firstName lastName company')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Order.countDocuments(filter);
    const pages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: orders,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages,
      },
    });
  } catch (error) {
    console.error('Erreur lors de la récupération de toutes les commandes:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération de toutes les commandes',
    });
  }
};

/**
 * @swagger
 * /api/orders/{id}/payment:
 *   post:
 *     summary: Traiter le paiement d'une commande
 *     tags: [Orders]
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
 *               - paymentMethod
 *               - paymentDetails
 *             properties:
 *               paymentMethod:
 *                 type: string
 *               paymentDetails:
 *                 type: object
 *     responses:
 *       200:
 *         description: Paiement traité avec succès
 */
const processPayment = async (req, res) => {
  try {
    const { paymentMethod, paymentDetails } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée',
      });
    }

    if (order.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'êtes pas autorisé à payer cette commande',
      });
    }

    if (order.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Cette commande ne peut plus être payée',
      });
    }

    // Simuler le traitement du paiement
    // En production, intégrer avec CinetPay ou autre service
    order.paymentStatus = 'paid';
    order.paymentMethod = paymentMethod;
    order.paymentDetails = paymentDetails;
    order.paidAt = new Date();
    order.status = 'confirmed';

    await order.save();

    const updatedOrder = await Order.findById(req.params.id)
      .populate('items.product', 'name images price')
      .populate('user', 'firstName lastName email')
      .populate('seller', 'firstName lastName company');

    res.json({
      success: true,
      message: 'Paiement traité avec succès',
      data: updatedOrder,
    });
  } catch (error) {
    console.error('Erreur lors du traitement du paiement:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors du traitement du paiement',
    });
  }
};

module.exports = {
  getUserOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  getSellerOrders,
  getAllOrders,
  processPayment,
};
