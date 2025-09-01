const Order = require('../models/Order');
const { validationResult } = require('express-validator');
const axios = require('axios');

/**
 * @swagger
 * /api/payments/initiate:
 *   post:
 *     summary: Initier un paiement
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderId
 *               - paymentMethod
 *             properties:
 *               orderId:
 *                 type: string
 *               paymentMethod:
 *                 type: string
 *                 enum: [cinetpay, paypal, bank_transfer, stripe, orange_money, mtn_mobile_money, wave]
 *     responses:
 *       200:
 *         description: Paiement initié avec succès
 */
const initiatePayment = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { orderId, paymentMethod } = req.body;

    const order = await Order.findById(orderId)
      .populate('user', 'firstName lastName email phone')
      .populate('seller', 'firstName lastName company');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée'
      });
    }

    if (order.user._id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'êtes pas autorisé à payer cette commande'
      });
    }

    if (order.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Cette commande ne peut plus être payée'
      });
    }

    let paymentData;

    switch (paymentMethod) {
      case 'orange_money':
        paymentData = await initiateOrangeMoneyPayment(order);
        break;
      case 'mtn_mobile_money':
        paymentData = await initiateMTNMobileMoneyPayment(order);
        break;
      case 'wave':
        paymentData = await initiateWavePayment(order);
        break;
      case 'cinetpay':
        paymentData = await initiateCinetPayPayment(order);
        break;
      case 'paypal':
        paymentData = await initiatePayPalPayment(order);
        break;
      case 'stripe':
      case 'card':
        paymentData = await initiateCardPayment(order);
        break;
      case 'bank_transfer':
        paymentData = await initiateBankTransfer(order);
        break;
      default:
        return res.status(400).json({
          success: false,
          message: 'Méthode de paiement non supportée'
        });
    }

    res.json({
      success: true,
      message: 'Paiement initié avec succès',
      data: paymentData
    });
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Erreur lors de l\'initiation du paiement:', error);
    }
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'initiation du paiement'
    });
  }
};

/**
 * @swagger
 * /api/payments/cinetpay/callback:
 *   post:
 *     summary: Callback CinetPay
 *     tags: [Payments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Callback traité avec succès
 */
const cinetPayCallback = async (req, res) => {
  try {
    const { 
      cpm_trans_id, 
      cpm_result, 
      cpm_trans_status, 
      cpm_amount, 
      cpm_currency,
      cpm_custom 
    } = req.body;

    // Vérifier la signature CinetPay (en production)
    // const isValidSignature = verifyCinetPaySignature(req.body, req.headers);
    // if (!isValidSignature) {
    //   return res.status(400).json({ error: 'Signature invalide' });
    // }

    const orderId = cpm_custom;
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée'
      });
    }

    if (cpm_trans_status === 'ACCEPTED') {
      // Paiement réussi
      order.paymentStatus = 'paid';
      order.paymentMethod = 'cinetpay';
      order.paymentDetails = {
        transactionId: cpm_trans_id,
        amount: cpm_amount,
        currency: cpm_currency,
        status: cpm_trans_status
      };
      order.paidAt = new Date();
      order.status = 'confirmed';

      await order.save();

      // Envoyer une notification au vendeur
      // await sendPaymentNotification(order);

      res.json({
        success: true,
        message: 'Paiement traité avec succès'
      });
    } else {
      // Paiement échoué
      order.paymentStatus = 'failed';
      order.paymentDetails = {
        transactionId: cpm_trans_id,
        status: cpm_trans_status,
        error: cpm_result
      };

      await order.save();

      res.json({
        success: false,
        message: 'Paiement échoué'
      });
    }
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Erreur lors du traitement du callback CinetPay:', error);
    }
    res.status(500).json({
      success: false,
      message: 'Erreur lors du traitement du callback'
    });
  }
};

/**
 * @swagger
 * /api/payments/verify/{transactionId}:
 *   get:
 *     summary: Vérifier le statut d'un paiement
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: transactionId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de transaction
 *     responses:
 *       200:
 *         description: Statut du paiement
 */
const verifyPayment = async (req, res) => {
  try {
    const { transactionId } = req.params;

    // En production, vérifier avec CinetPay API
    const paymentStatus = await verifyCinetPayTransaction(transactionId);

    res.json({
      success: true,
      data: paymentStatus
    });
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Erreur lors de la vérification du paiement:', error);
    }
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la vérification du paiement'
    });
  }
};

// Fonctions utilitaires pour les différents modes de paiement
const initiateCinetPayPayment = async (order) => {
  // NOTE POUR L'UTILISATEUR: Assurez-vous que vos clés CINETPAY_API_KEY et CINETPAY_SITE_ID sont bien configurées dans votre fichier .env
  if (!process.env.CINETPAY_API_KEY || !process.env.CINETPAY_SITE_ID) {
    throw new Error('Les clés API CinetPay ne sont pas configurées.');
  }

  const transactionId = `AEP-${order._id.toString().slice(-8)}-${Date.now()}`;
  
  const cinetPayData = {
    apikey: process.env.CINETPAY_API_KEY,
    site_id: process.env.CINETPAY_SITE_ID,
    transaction_id: transactionId,
    amount: order.totalAmount,
    currency: 'XOF',
    description: `Paiement pour la commande #${order.orderNumber}`,
    return_url: `${process.env.FRONTEND_URL}/payment-success?transaction_id=${transactionId}`,
    cancel_url: `${process.env.FRONTEND_URL}/payment-cancel`,
    notify_url: `${process.env.BACKEND_URL}/api/payments/cinetpay/callback`,
    // Mettez les informations du client ici
    customer_name: `${order.shippingAddress.firstName} ${order.shippingAddress.lastName}`,
    customer_surname: order.shippingAddress.firstName,
    customer_email: order.user.email, 
    customer_phone_number: order.shippingAddress.phone,
    customer_address: order.shippingAddress.street,
    customer_city: order.shippingAddress.city,
    customer_country: order.shippingAddress.country.toUpperCase(),
    customer_zip_code: order.shippingAddress.postalCode
  };

  try {
    const response = await axios.post('https://api-checkout.cinetpay.com/v2/payment', cinetPayData, {
      headers: { 'Content-Type': 'application/json' },
      timeout: parseInt(process.env.PAYMENT_TIMEOUT) || 60000
    });

    if (response.data.code === '201') {
      return {
        paymentUrl: response.data.data.payment_url,
        transactionId: cinetPayData.transaction_id
      };
    } else {
      throw new Error(response.data.message || 'Erreur lors de l\'initiation du paiement CinetPay');
    }
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Erreur CinetPay:', error.response ? JSON.stringify(error.response.data).replace(/[\r\n]/g, '') : error.message.replace(/[\r\n]/g, ''));
    }
    throw new Error('Impossible de communiquer avec CinetPay.');
  }
};

const initiatePayPalPayment = async (order) => {
  // Configuration PayPal
  const paypalConfig = {
    amount: order.totalAmount,
    currency: 'USD',
    description: `Commande ${order._id}`,
    return_url: `${process.env.FRONTEND_URL}/payment/success`,
    cancel_url: `${process.env.FRONTEND_URL}/payment/cancel`
  };

  // En production, intégrer PayPal SDK
  return {
    paymentUrl: `https://www.paypal.com/pay?amount=${order.totalAmount}`,
    transactionId: `PAYPAL_${Date.now()}`,
    amount: order.totalAmount,
    currency: 'USD'
  };
};

const initiateBankTransfer = async (order) => {
  // Informations de transfert bancaire
  const bankInfo = {
    bankName: 'Banque Atlantique',
    accountNumber: 'SN123456789',
    accountName: 'Africa Export Platform',
    swiftCode: 'ATLSSNDA',
    reference: `ORDER_${order._id}`
  };

  return {
    bankInfo,
    amount: order.totalAmount,
    currency: 'XOF',
    reference: bankInfo.reference
  };
};

// Fonctions pour Orange Money
const initiateOrangeMoneyPayment = async (order) => {
  if (!process.env.ORANGE_MONEY_MERCHANT_KEY) {
    throw new Error('Orange Money: Clés API non configurées. Ajoutez ORANGE_MONEY_MERCHANT_KEY dans votre fichier .env');
  }

  const orangeMoneyData = {
    merchant_key: process.env.ORANGE_MONEY_MERCHANT_KEY,
    currency: 'XOF',
    order_id: order._id.toString(),
    amount: order.totalAmount,
    return_url: `${process.env.FRONTEND_URL}/payment/success`,
    cancel_url: `${process.env.FRONTEND_URL}/payment/cancel`,
    notif_url: `${process.env.BACKEND_URL}/api/payments/orange-money/callback`,
    lang: 'fr',
    reference: `AEP-OM-${order._id.toString().slice(-8)}`,
    customer_phone: order.shippingAddress.phone,
    customer_name: `${order.shippingAddress.firstName} ${order.shippingAddress.lastName}`
  };

  try {
    // Intégration avec l'API Orange Money
    const response = await axios.post('https://api.orange.com/orange-money-webpay/dev/v1/webpayment', orangeMoneyData, {
      headers: {
        'Authorization': `Bearer ${process.env.ORANGE_MONEY_ACCESS_TOKEN}`,
        'Content-Type': 'application/json'
      },
      timeout: parseInt(process.env.PAYMENT_TIMEOUT) || 60000
    });

    if (response.data.status === 'SUCCESS') {
      return {
        paymentUrl: response.data.pay_url,
        transactionId: orangeMoneyData.reference,
        amount: order.totalAmount,
        currency: 'XOF',
        instructions: 'Vous serez redirigé vers Orange Money pour finaliser le paiement'
      };
    } else {
      throw new Error(response.data.message || 'Erreur lors de l\'initiation du paiement Orange Money');
    }
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Erreur Orange Money:', error.response ? error.response.data : error.message);
    }
    throw new Error('Impossible de communiquer avec Orange Money. Vérifiez vos clés API.');
  }
};

// Fonctions pour MTN Mobile Money
const initiateMTNMobileMoneyPayment = async (order) => {
  if (!process.env.MTN_COLLECTION_SUBSCRIPTION_KEY) {
    throw new Error('MTN Mobile Money: Clés API non configurées. Ajoutez MTN_COLLECTION_SUBSCRIPTION_KEY dans votre fichier .env');
  }

  const mtnData = {
    amount: order.totalAmount.toString(),
    currency: 'XOF',
    externalId: `AEP-MTN-${order._id.toString().slice(-8)}`,
    payer: {
      partyIdType: 'MSISDN',
      partyId: order.shippingAddress.phone
    },
    payerMessage: `Paiement commande ${order.orderNumber}`,
    payeeNote: 'Africa Export Platform'
  };

  try {
    // Intégration avec l'API MTN MoMo
    const response = await axios.post('https://sandbox.momodeveloper.mtn.com/collection/v1_0/requesttopay', mtnData, {
      headers: {
        'Authorization': `Bearer ${process.env.MTN_ACCESS_TOKEN}`,
        'X-Reference-Id': mtnData.externalId,
        'X-Target-Environment': process.env.MTN_ENVIRONMENT || 'sandbox',
        'Ocp-Apim-Subscription-Key': process.env.MTN_COLLECTION_SUBSCRIPTION_KEY,
        'Content-Type': 'application/json'
      },
      timeout: parseInt(process.env.PAYMENT_TIMEOUT) || 60000
    });

    return {
      paymentUrl: `${process.env.FRONTEND_URL}/payment/mtn-redirect?ref=${mtnData.externalId}`,
      transactionId: mtnData.externalId,
      amount: order.totalAmount,
      currency: 'XOF',
      instructions: 'Composez *126# sur votre téléphone MTN pour finaliser le paiement'
    };
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Erreur MTN Mobile Money:', error.response ? error.response.data : error.message);
    }
    throw new Error('Impossible de communiquer avec MTN Mobile Money. Vérifiez vos clés API.');
  }
};

// Fonctions pour Wave
const initiateWavePayment = async (order) => {
  if (!process.env.WAVE_API_KEY) {
    throw new Error('Wave: Clés API non configurées. Ajoutez WAVE_API_KEY dans votre fichier .env');
  }

  const waveData = {
    amount: order.totalAmount,
    currency: 'XOF',
    checkout_intent: `AEP-WAVE-${order._id.toString().slice(-8)}`,
    success_url: `${process.env.FRONTEND_URL}/payment/success`,
    error_url: `${process.env.FRONTEND_URL}/payment/cancel`,
    webhook_url: `${process.env.BACKEND_URL}/api/payments/wave/callback`,
    client_reference: order._id.toString()
  };

  try {
    // Intégration avec l'API Wave
    const response = await axios.post('https://api.wave.com/v1/checkout/sessions', waveData, {
      headers: {
        'Authorization': `Bearer ${process.env.WAVE_API_KEY}`,
        'Content-Type': 'application/json'
      },
      timeout: parseInt(process.env.PAYMENT_TIMEOUT) || 60000
    });

    if (response.data.wave_launch_url) {
      return {
        paymentUrl: response.data.wave_launch_url,
        transactionId: waveData.checkout_intent,
        amount: order.totalAmount,
        currency: 'XOF',
        instructions: 'Vous serez redirigé vers Wave pour finaliser le paiement'
      };
    } else {
      throw new Error('Erreur lors de la création de la session Wave');
    }
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Erreur Wave:', error.response ? error.response.data : error.message);
    }
    throw new Error('Impossible de communiquer avec Wave. Vérifiez vos clés API.');
  }
};

// Fonctions pour Carte Bancaire
const initiateCardPayment = async (order) => {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('Stripe: Clés API non configurées. Ajoutez STRIPE_SECRET_KEY dans votre fichier .env');
  }

  const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

  try {
    // Créer une session de paiement Stripe
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'xof',
          product_data: {
            name: `Commande ${order.orderNumber}`,
            description: 'Africa Export Platform'
          },
          unit_amount: order.totalAmount * 100 // Stripe utilise les centimes
        },
        quantity: 1
      }],
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/payment/cancel`,
      metadata: {
        order_id: order._id.toString()
      }
    });

    return {
      paymentUrl: session.url,
      transactionId: session.id,
      amount: order.totalAmount,
      currency: 'XOF',
      instructions: 'Vous serez redirigé vers la page de paiement sécurisée Stripe'
    };
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Erreur Stripe:', error.message);
    }
    throw new Error('Impossible de créer la session de paiement Stripe. Vérifiez vos clés API.');
  }
};

const verifyCinetPayTransaction = async (transactionId) => {
  // En production, faire un appel API à CinetPay pour vérifier
  // const response = await axios.post('https://api-checkout.cinetpay.com/v2/payment/check', {
  //   apikey: process.env.CINETPAY_API_KEY,
  //   site_id: process.env.CINETPAY_SITE_ID,
  //   transaction_id: transactionId
  // });

  // Simulation pour le développement
  return {
    transactionId,
    status: 'ACCEPTED',
    amount: 0,
    currency: 'XOF'
  };
};

const stripeWebhook = async (req, res) => {
  const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const sig = req.headers['stripe-signature'];

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    if (process.env.NODE_ENV === 'development') {
      console.log(`Webhook signature verification failed.`, err.message);
    }
    return res.sendStatus(400);
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      const orderId = session.metadata.order_id;
      
      const order = await Order.findById(orderId);
      if (order && order.paymentStatus !== 'paid') {
        order.paymentStatus = 'paid';
        order.paymentMethod = 'card';
        order.paymentDetails = {
          transactionId: session.id,
          amount: session.amount_total / 100,
          currency: session.currency,
          status: 'completed'
        };
        order.paidAt = new Date();
        order.status = 'confirmed';
        await order.save();
        if (process.env.NODE_ENV === 'development') {
          console.log(`Order ${orderId} has been paid.`);
        }
      }
      break;
    // ... handle other event types
    default:
      if (process.env.NODE_ENV === 'development') {
        console.log(`Unhandled event type ${event.type}`);
      }
  }

  res.json({received: true});
};

module.exports = {
  initiatePayment,
  cinetPayCallback,
  verifyPayment,
  initiateCardPayment,
  stripeWebhook
}; 