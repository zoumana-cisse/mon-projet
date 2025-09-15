const mongoose = require('mongoose');

/**
 * @swagger
 * components:
 *   schemas:
 *     Order:
 *       type: object
 *       required:
 *         - user
 *         - items
 *         - totalAmount
 *         - status
 *       properties:
 *         _id:
 *           type: string
 *           description: ID unique de la commande
 *         user:
 *           type: string
 *           description: ID de l'utilisateur
 *         items:
 *           type: array
 *           items:
 *             type: object
 *           description: Produits commandés
 *         totalAmount:
 *           type: number
 *           description: Montant total de la commande
 *         status:
 *           type: string
 *           enum: [pending, confirmed, processing, shipped, delivered, cancelled]
 *           description: Statut de la commande
 *         shippingAddress:
 *           type: object
 *           description: Adresse de livraison
 *         paymentMethod:
 *           type: string
 *           description: Méthode de paiement
 *         paymentStatus:
 *           type: string
 *           enum: [pending, paid, failed, refunded]
 *           description: Statut du paiement
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true,
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Utilisateur est requis'],
  },
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: [1, 'La quantité doit être au moins 1'],
    },
    unitPrice: {
      type: Number,
      required: true,
      min: [0, 'Le prix unitaire ne peut pas être négatif'],
    },
    totalPrice: {
      type: Number,
      required: true,
      min: [0, 'Le prix total ne peut pas être négatif'],
    },
    unit: {
      type: String,
      required: true,
    },
  }],
  subtotal: {
    type: Number,
    required: true,
    min: [0, 'Le sous-total ne peut pas être négatif'],
  },
  shippingCost: {
    type: Number,
    default: 0,
    min: [0, 'Les frais de livraison ne peuvent pas être négatifs'],
  },
  tax: {
    type: Number,
    default: 0,
    min: [0, 'La taxe ne peut pas être négative'],
  },
  discount: {
    type: Number,
    default: 0,
    min: [0, 'La remise ne peut pas être négative'],
  },
  totalAmount: {
    type: Number,
    required: true,
    min: [0, 'Le montant total ne peut pas être négatif'],
  },
  commissionAmount: {
    type: Number,
    required: true,
    default: 0,
    min: [0, 'La commission ne peut pas être négative'],
  },
  currency: {
    type: String,
    enum: ['FCFA', 'USD', 'EUR'],
    default: 'FCFA',
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending',
  },
  paymentMethod: {
    type: String,
    enum: ['orange_money', 'mtn_mobile_money', 'wave', 'paypal', 'card', 'bank_transfer'],
    required: [true, 'Méthode de paiement est requise'],
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed', 'refunded'],
    default: 'pending',
  },
  sellerPayoutStatus: {
    type: String,
    enum: ['pending', 'processing', 'paid', 'failed'],
    default: 'pending',
  },
  paymentId: {
    type: String,
  },
  shippingAddress: {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    street: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    country: {
      type: String,
      required: true,
      trim: true,
      default: 'Sénégal',
    },
    postalCode: {
      type: String,
      trim: true,
    },
  },
  shippingMethod: {
    type: String,
    enum: ['standard', 'express', 'pickup'],
    default: 'standard',
  },
  estimatedDelivery: {
    type: Date,
  },
  trackingNumber: {
    type: String,
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [500, 'Les notes ne peuvent pas dépasser 500 caractères'],
  },
  sellerNotes: {
    type: String,
    trim: true,
    maxlength: [500, 'Les notes vendeur ne peuvent pas dépasser 500 caractères'],
  },
  cancelledAt: {
    type: Date,
  },
  cancelledBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  cancellationReason: {
    type: String,
    trim: true,
  },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Index pour améliorer les performances
orderSchema.index({ user: 1 });
orderSchema.index({ status: 1 });
orderSchema.index({ paymentStatus: 1 });
orderSchema.index({ createdAt: -1 });
orderSchema.index({ 'items.seller': 1 });

// Génération automatique du numéro de commande
orderSchema.pre('save', async function (next) {
  if (this.isNew) {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    // Compter les commandes du jour
    const todayOrders = await this.constructor.countDocuments({
      createdAt: {
        $gte: new Date(date.getFullYear(), date.getMonth(), date.getDate()),
        $lt: new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1),
      },
    });

    const orderNumber = `CMD-${year}${month}${day}-${String(todayOrders + 1).padStart(4, '0')}`;
    this.orderNumber = orderNumber;
  }
  next();
});

// Méthode pour calculer le total
orderSchema.methods.calculateTotal = function () {
  this.subtotal = this.items.reduce((sum, item) => sum + item.totalPrice, 0);
  this.totalAmount = this.subtotal + this.shippingCost + this.tax - this.discount;
  return this.totalAmount;
};

// Méthode pour mettre à jour le statut
orderSchema.methods.updateStatus = function (newStatus, userId = null) {
  this.status = newStatus;

  if (newStatus === 'cancelled') {
    this.cancelledAt = new Date();
    this.cancelledBy = userId;
  }

  return this.save();
};

// Méthode pour vérifier si la commande peut être annulée
orderSchema.methods.canBeCancelled = function () {
  return ['pending', 'confirmed'].includes(this.status);
};

// Méthode pour obtenir le statut en français
orderSchema.methods.getStatusInFrench = function () {
  const statusMap = {
    pending: 'En attente',
    confirmed: 'Confirmée',
    processing: 'En traitement',
    shipped: 'Expédiée',
    delivered: 'Livrée',
    cancelled: 'Annulée',
  };
  return statusMap[this.status] || this.status;
};

// Méthode pour obtenir le statut de paiement en français
orderSchema.methods.getPaymentStatusInFrench = function () {
  const statusMap = {
    pending: 'En attente',
    paid: 'Payé',
    failed: 'Échoué',
    refunded: 'Remboursé',
  };
  return statusMap[this.paymentStatus] || this.paymentStatus;
};

// Méthode statique pour obtenir les commandes d'un vendeur
orderSchema.statics.getSellerOrders = function (sellerId, page = 1, limit = 10) {
  return this.find({ 'items.seller': sellerId })
    .populate('user', 'firstName lastName email phone')
    .populate('items.product', 'name images')
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);
};

// Méthode statique pour obtenir les statistiques
orderSchema.statics.getStats = function (userId, role = 'user') {
  const matchStage = role === 'seller'
    ? { 'items.seller': userId }
    : { user: userId };

  return this.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: null,
        totalOrders: { $sum: 1 },
        totalRevenue: { $sum: '$totalAmount' },
        averageOrderValue: { $avg: '$totalAmount' },
      },
    },
  ]);
};

module.exports = mongoose.model('Order', orderSchema);
