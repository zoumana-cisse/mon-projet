const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
require('dotenv').config();

const activateAllUserDashboards = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Trouver tous les utilisateurs
    const users = await User.find({ role: { $in: ['user', 'seller', 'admin'] } });
    console.log(`👥 ${users.length} utilisateurs trouvés`);

    for (const user of users) {
      console.log(`\n👤 Traitement de ${user.firstName} ${user.lastName} (${user.role})`);
      
      // Vérifier les commandes de cet utilisateur
      const userOrders = await Order.find({ user: user._id });
      console.log(`📦 Commandes existantes: ${userOrders.length}`);

      if (userOrders.length === 0) {
        console.log('⚠️ Aucune commande, création de commandes de test...');
        
        // Trouver des produits existants
        const products = await Product.find().limit(2);
        if (products.length === 0) {
          console.log('❌ Aucun produit trouvé, impossible de créer des commandes');
          continue;
        }

        // Créer des commandes pour cet utilisateur
        const generateOrderNumber = () => 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();
        
        const newOrders = [
          {
            orderNumber: generateOrderNumber(),
            user: user._id,
            items: [
              {
                product: products[0]._id,
                quantity: 1,
                unitPrice: products[0].price,
                totalPrice: products[0].price,
                unit: 'kg',
                seller: products[0].seller
              }
            ],
            subtotal: products[0].price,
            totalAmount: products[0].price,
            commissionAmount: products[0].price * 0.05,
            status: 'delivered',
            shippingAddress: {
              firstName: user.firstName,
              lastName: user.lastName,
              phone: user.phone || '+2250123456789',
              street: user.address?.street || '123 Rue Test',
              city: user.address?.city || 'Abidjan',
              country: user.address?.country || 'Côte d\'Ivoire'
            },
            paymentMethod: 'orange_money'
          }
        ];

        // Ajouter une commande en attente pour les utilisateurs normaux
        if (user.role === 'user') {
          newOrders.push({
            orderNumber: generateOrderNumber(),
            user: user._id,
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
              firstName: user.firstName,
              lastName: user.lastName,
              phone: user.phone || '+2250123456789',
              street: user.address?.street || '123 Rue Test',
              city: user.address?.city || 'Abidjan',
              country: user.address?.country || 'Côte d\'Ivoire'
            },
            paymentMethod: 'mtn_mobile_money'
          });
        }

        const createdOrders = await Order.insertMany(newOrders);
        console.log(`✅ ${createdOrders.length} commandes créées`);
      }

      // Afficher les statistiques
      const stats = {
        totalOrders: await Order.countDocuments({ user: user._id }),
        pendingOrders: await Order.countDocuments({ user: user._id, status: 'pending' }),
        deliveredOrders: await Order.countDocuments({ user: user._id, status: 'delivered' }),
        totalSpent: await Order.aggregate([
          { $match: { user: user._id, status: 'delivered' } },
          { $group: { _id: null, total: { $sum: '$totalAmount' } } }
        ])
      };

      console.log(`📊 Stats: ${stats.totalOrders} commandes (${stats.pendingOrders} en attente, ${stats.deliveredOrders} livrées) - ${stats.totalSpent[0]?.total || 0} FCFA`);
    }

    console.log('\n🎉 Tous les tableaux de bord utilisateur sont maintenant activés !');
    console.log('\n🔑 Comptes avec données:');
    console.log('👤 Utilisateur: user@test.com / password');
    console.log('🏪 Vendeur: seller@test.com / password');
    console.log('👑 Admin: admin@africa-export.com / password');
    console.log('👤 Cece: ceceduonamou1@gmail.com / password');

  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

activateAllUserDashboards();





