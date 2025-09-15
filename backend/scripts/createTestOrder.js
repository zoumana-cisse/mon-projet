const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const Notification = require('../models/Notification');
require('dotenv').config();

const createTestOrder = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Trouver un acheteur, un vendeur et un produit
    const buyer = await User.findOne({ role: 'user' });
    const seller = await User.findOne({ role: 'seller' });
    const product = await Product.findOne({ seller: seller._id });

    if (!buyer || !seller || !product) {
      console.log('❌ Données manquantes:', { buyer: !!buyer, seller: !!seller, product: !!product });
      return;
    }

    console.log('Acheteur:', buyer.email);
    console.log('Vendeur:', seller.email);
    console.log('Produit:', product.name);

    // Créer une commande de test
    const orderData = {
      user: buyer._id,
      items: [{
        product: product._id,
        seller: seller._id,
        quantity: 2,
        unitPrice: product.price,
        totalPrice: product.price * 2,
        unit: product.unit,
      }],
      subtotal: product.price * 2,
      totalAmount: product.price * 2,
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

    // Créer la notification pour le vendeur
    const notification = new Notification({
      recipient: seller._id,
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
    console.log('✅ Notification créée:', notification._id);

    console.log('\n🎉 Test terminé ! Connectez-vous en tant que vendeur pour voir la notification.');
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

createTestOrder();
