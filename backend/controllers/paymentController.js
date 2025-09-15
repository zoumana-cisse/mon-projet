const Payment = require('../models/Payment');
const Order = require('../models/Order');
const User = require('../models/User');

/**
 * Créer un nouveau paiement
 */
const createPayment = async (req, res) => {
  try {
    const { orderId, paymentMethod, paymentDetails } = req.body;
    const userId = req.user.id;

    // Vérifier que la commande existe et appartient à l'utilisateur
    const order = await Order.findOne({ _id: orderId, user: userId });
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée'
      });
    }

    // Vérifier qu'il n'y a pas déjà un paiement pour cette commande
    const existingPayment = await Payment.findOne({ order: orderId });
    if (existingPayment) {
      return res.status(400).json({
        success: false,
        message: 'Un paiement existe déjà pour cette commande'
      });
    }

    // Générer un ID de transaction unique
    const transactionId = `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Créer le paiement
    const payment = new Payment({
      order: orderId,
      user: userId,
      amount: order.total,
      currency: 'XOF',
      paymentMethod,
      transactionId,
      paymentDetails,
      status: 'pending'
    });

    await payment.save();

    // Simuler le traitement du paiement selon la méthode
    let paymentResult;
    switch (paymentMethod) {
      case 'mobile_money':
        paymentResult = await processMobileMoneyPayment(payment);
        break;
      case 'bank_transfer':
        paymentResult = await processBankTransfer(payment);
        break;
      case 'cash_on_delivery':
        paymentResult = await processCashOnDelivery(payment);
        break;
      default:
        return res.status(400).json({
          success: false,
          message: 'Méthode de paiement non supportée'
        });
    }

    res.status(201).json({
      success: true,
      message: 'Paiement créé avec succès',
      data: {
        payment: paymentResult,
        paymentUrl: paymentResult.paymentUrl || null
      }
    });

  } catch (error) {
    console.error('Erreur lors de la création du paiement:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création du paiement'
    });
  }
};

/**
 * Traiter un paiement mobile money
 */
const processMobileMoneyPayment = async (payment) => {
  try {
    // Simulation du traitement mobile money
    // Dans un vrai projet, intégrer avec Orange Money, Free Money, etc.
    
    payment.status = 'processing';
    payment.gatewayResponse = {
      provider: 'mobile_money',
      transactionId: payment.transactionId,
      status: 'processing'
    };
    
    await payment.save();

    // Simuler un délai de traitement
    setTimeout(async () => {
      payment.status = 'completed';
      payment.processedAt = new Date();
      await payment.save();

      // Mettre à jour le statut de la commande
      await Order.findByIdAndUpdate(payment.order, { 
        status: 'confirmed',
        paymentStatus: 'paid'
      });
    }, 5000);

    return {
      ...payment.toObject(),
      paymentUrl: null,
      instructions: `Envoyez ${payment.amount} XOF au ${payment.paymentDetails.phoneNumber}`
    };

  } catch (error) {
    payment.status = 'failed';
    payment.failureReason = error.message;
    await payment.save();
    throw error;
  }
};

/**
 * Traiter un virement bancaire
 */
const processBankTransfer = async (payment) => {
  try {
    payment.status = 'processing';
    payment.gatewayResponse = {
      provider: 'bank_transfer',
      transactionId: payment.transactionId,
      status: 'pending_confirmation'
    };
    
    await payment.save();

    return {
      ...payment.toObject(),
      paymentUrl: null,
      instructions: `Effectuez un virement de ${payment.amount} XOF vers le compte ${payment.paymentDetails.accountNumber}`
    };

  } catch (error) {
    payment.status = 'failed';
    payment.failureReason = error.message;
    await payment.save();
    throw error;
  }
};

/**
 * Traiter un paiement à la livraison
 */
const processCashOnDelivery = async (payment) => {
  try {
    payment.status = 'pending';
    payment.gatewayResponse = {
      provider: 'cash_on_delivery',
      transactionId: payment.transactionId,
      status: 'pending_delivery'
    };
    
    await payment.save();

    return {
      ...payment.toObject(),
      paymentUrl: null,
      instructions: `Paiement de ${payment.amount} XOF à effectuer lors de la livraison`
    };

  } catch (error) {
    payment.status = 'failed';
    payment.failureReason = error.message;
    await payment.save();
    throw error;
  }
};

/**
 * Vérifier le statut d'un paiement
 */
const getPaymentStatus = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const userId = req.user.id;

    const payment = await Payment.findOne({ _id: paymentId, user: userId })
      .populate('order', 'orderNumber status')
      .populate('user', 'firstName lastName email');

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Paiement non trouvé'
      });
    }

    res.json({
      success: true,
      data: payment
    });

  } catch (error) {
    console.error('Erreur lors de la récupération du statut du paiement:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du statut du paiement'
    });
  }
};

/**
 * Obtenir l'historique des paiements d'un utilisateur
 */
const getUserPayments = async (req, res) => {
  try {
    const userId = req.user.id;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const payments = await Payment.find({ user: userId })
      .populate('order', 'orderNumber total')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Payment.countDocuments({ user: userId });

    res.json({
      success: true,
      data: {
        payments,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalItems: total,
          itemsPerPage: limit
        }
      }
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des paiements:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des paiements'
    });
  }
};

/**
 * Confirmer un paiement (pour les virements bancaires)
 */
const confirmPayment = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const { confirmationCode } = req.body;

    const payment = await Payment.findById(paymentId);
    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Paiement non trouvé'
      });
    }

    // Vérifier le code de confirmation (simulation)
    if (confirmationCode !== 'CONFIRM123') {
      return res.status(400).json({
        success: false,
        message: 'Code de confirmation invalide'
      });
    }

    payment.status = 'completed';
    payment.processedAt = new Date();
    await payment.save();

    // Mettre à jour le statut de la commande
    await Order.findByIdAndUpdate(payment.order, { 
      status: 'confirmed',
      paymentStatus: 'paid'
    });

    res.json({
      success: true,
      message: 'Paiement confirmé avec succès',
      data: payment
    });

  } catch (error) {
    console.error('Erreur lors de la confirmation du paiement:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la confirmation du paiement'
    });
  }
};

module.exports = {
  createPayment,
  getPaymentStatus,
  getUserPayments,
  confirmPayment
};