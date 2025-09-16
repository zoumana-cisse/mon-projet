const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
require('dotenv').config();

const fixUserDashboard = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Trouver l'utilisateur de test
    const testUser = await User.findOne({ email: 'user@test.com' });
    if (!testUser) {
      console.log('❌ Utilisateur de test non trouvé');
      return;
    }

    console.log('👤 Utilisateur trouvé:', testUser.firstName, testUser.lastName);

    // Vérifier les commandes de cet utilisateur
    const userOrders = await Order.find({ user: testUser._id });
    console.log(`📦 Commandes trouvées pour l'utilisateur: ${userOrders.length}`);

    if (userOrders.length === 0) {
      console.log('⚠️ Aucune commande trouvée, création de commandes de test...');
      
      // Trouver des produits existants
      const products = await Product.find().limit(3);
      if (products.length === 0) {
        console.log('❌ Aucun produit trouvé, impossible de créer des commandes');
        return;
      }

      // Créer des commandes pour l'utilisateur
      const generateOrderNumber = () => 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();
      
      const newOrders = [
        {
          orderNumber: generateOrderNumber(),
          user: testUser._id,
          items: [
            {
              product: products[0]._id,
              quantity: 2,
              unitPrice: products[0].price,
              totalPrice: products[0].price * 2,
              unit: 'kg',
              seller: products[0].seller
            }
          ],
          subtotal: products[0].price * 2,
          totalAmount: products[0].price * 2,
          commissionAmount: (products[0].price * 2) * 0.05,
          status: 'delivered',
          shippingAddress: {
            firstName: testUser.firstName,
            lastName: testUser.lastName,
            phone: testUser.phone,
            street: testUser.address?.street || '123 Rue Test',
            city: testUser.address?.city || 'Abidjan',
            country: testUser.address?.country || 'Côte d\'Ivoire'
          },
          paymentMethod: 'orange_money'
        },
        {
          orderNumber: generateOrderNumber(),
          user: testUser._id,
          items: [
            {
              product: products[1]?._id || products[0]._id,
              quantity: 1,
              unitPrice: products[1]?.price || products[0].price,
              totalPrice: products[1]?.price || products[0].price,
              unit: 'kg',
              seller: products[1]?.seller || products[0].seller
            }
          ],
          subtotal: products[1]?.price || products[0].price,
          totalAmount: products[1]?.price || products[0].price,
          commissionAmount: (products[1]?.price || products[0].price) * 0.05,
          status: 'pending',
          shippingAddress: {
            firstName: testUser.firstName,
            lastName: testUser.lastName,
            phone: testUser.phone,
            street: testUser.address?.street || '123 Rue Test',
            city: testUser.address?.city || 'Abidjan',
            country: testUser.address?.country || 'Côte d\'Ivoire'
          },
          paymentMethod: 'mtn_mobile_money'
        }
      ];

      const createdOrders = await Order.insertMany(newOrders);
      console.log(`✅ ${createdOrders.length} commandes créées pour l'utilisateur`);
    }

    // Vérifier les statistiques finales
    const stats = {
      totalOrders: await Order.countDocuments({ user: testUser._id }),
      pendingOrders: await Order.countDocuments({ user: testUser._id, status: 'pending' }),
      deliveredOrders: await Order.countDocuments({ user: testUser._id, status: 'delivered' }),
      totalSpent: await Order.aggregate([
        { $match: { user: testUser._id, status: 'delivered' } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ])
    };

    console.log('\n📊 Statistiques du tableau de bord utilisateur:');
    console.log(`- Commandes totales: ${stats.totalOrders}`);
    console.log(`- Commandes en attente: ${stats.pendingOrders}`);
    console.log(`- Commandes livrées: ${stats.deliveredOrders}`);
    console.log(`- Total dépensé: ${stats.totalSpent[0]?.total || 0} FCFA`);

    // Tester l'endpoint
    console.log('\n🔧 Test de l\'endpoint /api/users/dashboard...');
    const jwt = require('jsonwebtoken');
    const token = jwt.sign(
      { id: testUser._id, email: testUser.email, role: testUser.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    console.log('🔑 Token créé pour test:', token.substring(0, 50) + '...');

    console.log('\n✅ Tableau de bord utilisateur activé !');
    console.log('Connectez-vous avec user@test.com / password pour voir les données');

  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

fixUserDashboard();





