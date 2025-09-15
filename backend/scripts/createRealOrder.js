const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const Notification = require('../models/Notification');
require('dotenv').config();

const createRealOrder = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Trouver cece (vendeur) et zoumana (acheteur)
    const cece = await User.findOne({ email: 'ceceduonamou1@gmail.com' });
    const zoumana = await User.findOne({ email: { $regex: 'zoumana', $options: 'i' } });

    // Si zoumana n'existe pas, utiliser l'acheteur par défaut
    const buyer = zoumana || await User.findOne({ role: 'user' });

    // Trouver un produit de cece
    const product = await Product.findOne({ seller: cece._id });

    if (!cece || !buyer || !product) {
      console.log('❌ Données manquantes:', {
        cece: !!cece,
        buyer: !!buyer,
        product: !!product,
      });
      return;
    }

    console.log('👤 Vendeur (cece):', cece.email);
    console.log('👤 Acheteur:', buyer.email);
    console.log('📦 Produit:', product.name, '-', product.price, 'FCFA');

    // Créer la commande
    const orderData = {
      user: buyer._id,
      items: [{
        product: product._id,
        seller: cece._id,
        quantity: 1,
        unitPrice: product.price,
        totalPrice: product.price,
        unit: product.unit,
      }],
      subtotal: product.price,
      totalAmount: product.price,
      shippingAddress: {
        firstName: buyer.firstName,
        lastName: buyer.lastName,
        phone: buyer.phone || '+221 77 123 45 67',
        street: '123 Rue Test',
        city: 'Dakar',
        country: 'Sénégal',
      },
      paymentMethod: 'orange_money',
      status: 'pending',
    };

    const order = new Order(orderData);
    await order.save();
    console.log('✅ Commande créée:', order.orderNumber);

    // Créer la notification pour cece
    const notification = new Notification({
      recipient: cece._id,
      sender: buyer._id,
      type: 'order',
      title: 'Nouvelle commande reçue',
      message: `${buyer.firstName} ${buyer.lastName} a passé une commande de ${order.totalAmount.toLocaleString('fr-FR')} FCFA`,
      data: {
        orderId: order._id,
        amount: order.totalAmount,
      },
    });

    await notification.save();
    console.log('✅ Notification créée pour cece:', notification._id);

    console.log('\n🎉 Commande et notification créées ! Connectez-vous en tant que cece pour voir la notification.');
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

createRealOrder();
