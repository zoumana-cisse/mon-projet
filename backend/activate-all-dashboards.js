const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
require('dotenv').config();

const activateAllDashboards = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // 1. Créer des utilisateurs de test pour chaque rôle
    console.log('\n👥 Création des utilisateurs de test...');
    
    // Utilisateur normal
    const testUser = await User.findOneAndUpdate(
      { email: 'user@test.com' },
      {
        firstName: 'Marie',
        lastName: 'Kouassi',
        email: 'user@test.com',
        password: '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
        role: 'user',
        phone: '+2250712345678',
        address: {
          street: '123 Rue des Cocotiers',
          city: 'Abidjan',
          country: 'Côte d\'Ivoire'
        }
      },
      { upsert: true, new: true }
    );

    // Vendeur
    const testSeller = await User.findOneAndUpdate(
      { email: 'seller@test.com' },
      {
        firstName: 'Jean',
        lastName: 'Traoré',
        email: 'seller@test.com',
        password: '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
        role: 'seller',
        phone: '+2250598765432',
        company: 'Boutique Jean',
        address: {
          street: '456 Avenue de la Paix',
          city: 'Yamoussoukro',
          country: 'Côte d\'Ivoire'
        }
      },
      { upsert: true, new: true }
    );

    // Admin
    const testAdmin = await User.findOneAndUpdate(
      { email: 'admin@africa-export.com' },
      {
        firstName: 'Admin',
        lastName: 'Principal',
        email: 'admin@africa-export.com',
        password: '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
        role: 'admin',
        phone: '+2250123456789',
        company: 'Africa Export',
        address: {
          street: '789 Boulevard de la République',
          city: 'Dakar',
          country: 'Sénégal'
        }
      },
      { upsert: true, new: true }
    );

    console.log('✅ Utilisateurs créés/mis à jour');

    // 2. Créer des produits pour le vendeur
    console.log('\n📦 Création des produits...');
    
    await Product.deleteMany({ seller: testSeller._id });
    
    const products = [
      {
        name: 'Café Arabica Premium',
        description: 'Café arabica de qualité supérieure, torréfié artisanalement',
        price: 15000,
        category: 'Boissons',
        stock: 50,
        images: ['https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400'],
        seller: testSeller._id,
        status: 'approved',
        isAvailable: true
      },
      {
        name: 'Cacao Bio en Poudre',
        description: 'Cacao biologique 100% pur, idéal pour pâtisseries',
        price: 8500,
        category: 'Alimentation',
        stock: 30,
        images: ['https://images.unsplash.com/photo-1511381939415-e44015466834?w=400'],
        seller: testSeller._id,
        status: 'approved',
        isAvailable: true
      },
      {
        name: 'Huile de Palme Vierge',
        description: 'Huile de palme extraite à froid, parfaite pour la cuisine',
        price: 12000,
        category: 'Alimentation',
        stock: 25,
        images: ['https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400'],
        seller: testSeller._id,
        status: 'approved',
        isAvailable: true
      }
    ];

    const createdProducts = await Product.insertMany(products);
    console.log(`✅ ${createdProducts.length} produits créés`);

    // 3. Créer des commandes pour activer tous les tableaux de bord
    console.log('\n🛒 Création des commandes...');
    
    await Order.deleteMany({});
    
    const generateOrderNumber = () => 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();
    
    const orders = [
      // Commande pour l'utilisateur normal
      {
        orderNumber: generateOrderNumber(),
        user: testUser._id,
        items: [
          {
            product: createdProducts[0]._id,
            quantity: 2,
            unitPrice: createdProducts[0].price,
            totalPrice: createdProducts[0].price * 2,
            unit: 'kg',
            seller: testSeller._id
          }
        ],
        subtotal: createdProducts[0].price * 2,
        totalAmount: createdProducts[0].price * 2,
        commissionAmount: (createdProducts[0].price * 2) * 0.05,
        status: 'delivered',
        shippingAddress: {
          firstName: testUser.firstName,
          lastName: testUser.lastName,
          phone: testUser.phone,
          street: testUser.address.street,
          city: testUser.address.city,
          country: testUser.address.country
        },
        paymentMethod: 'orange_money'
      },
      // Commande en attente
      {
        orderNumber: generateOrderNumber(),
        user: testUser._id,
        items: [
          {
            product: createdProducts[1]._id,
            quantity: 1,
            unitPrice: createdProducts[1].price,
            totalPrice: createdProducts[1].price,
            unit: 'kg',
            seller: testSeller._id
          }
        ],
        subtotal: createdProducts[1].price,
        totalAmount: createdProducts[1].price,
        commissionAmount: createdProducts[1].price * 0.05,
        status: 'pending',
        shippingAddress: {
          firstName: testUser.firstName,
          lastName: testUser.lastName,
          phone: testUser.phone,
          street: testUser.address.street,
          city: testUser.address.city,
          country: testUser.address.country
        },
        paymentMethod: 'mtn_mobile_money'
      },
      // Commande en cours
      {
        orderNumber: generateOrderNumber(),
        user: testUser._id,
        items: [
          {
            product: createdProducts[2]._id,
            quantity: 3,
            unitPrice: createdProducts[2].price,
            totalPrice: createdProducts[2].price * 3,
            unit: 'L',
            seller: testSeller._id
          }
        ],
        subtotal: createdProducts[2].price * 3,
        totalAmount: createdProducts[2].price * 3,
        commissionAmount: (createdProducts[2].price * 3) * 0.05,
        status: 'processing',
        shippingAddress: {
          firstName: testUser.firstName,
          lastName: testUser.lastName,
          phone: testUser.phone,
          street: testUser.address.street,
          city: testUser.address.city,
          country: testUser.address.country
        },
        paymentMethod: 'wave'
      }
    ];

    const createdOrders = await Order.insertMany(orders);
    console.log(`✅ ${createdOrders.length} commandes créées`);

    // 4. Afficher les statistiques finales
    console.log('\n📊 Statistiques finales:');
    
    // Statistiques utilisateur
    const userStats = {
      totalOrders: await Order.countDocuments({ user: testUser._id }),
      pendingOrders: await Order.countDocuments({ user: testUser._id, status: 'pending' }),
      deliveredOrders: await Order.countDocuments({ user: testUser._id, status: 'delivered' }),
      totalSpent: await Order.aggregate([
        { $match: { user: testUser._id, status: 'delivered' } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ])
    };

    // Statistiques vendeur
    const sellerStats = {
      totalProducts: await Product.countDocuments({ seller: testSeller._id }),
      activeProducts: await Product.countDocuments({ seller: testSeller._id, isAvailable: true }),
      totalOrders: await Order.countDocuments({ 'items.seller': testSeller._id }),
      pendingOrders: await Order.countDocuments({ 'items.seller': testSeller._id, status: 'pending' }),
      deliveredOrders: await Order.countDocuments({ 'items.seller': testSeller._id, status: 'delivered' }),
      totalRevenue: await Order.aggregate([
        { $match: { 'items.seller': testSeller._id, status: 'delivered' } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ])
    };

    // Statistiques admin
    const adminStats = {
      totalUsers: await User.countDocuments({ role: { $in: ['user', 'seller'] } }),
      totalProducts: await Product.countDocuments(),
      totalOrders: await Order.countDocuments(),
      totalRevenue: await Order.aggregate([
        { $match: { status: 'delivered' } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ])
    };

    console.log('\n👤 Utilisateur:');
    console.log(`- Commandes: ${userStats.totalOrders} (${userStats.pendingOrders} en attente, ${userStats.deliveredOrders} livrées)`);
    console.log(`- Dépensé: ${userStats.totalSpent[0]?.total || 0} FCFA`);

    console.log('\n🏪 Vendeur:');
    console.log(`- Produits: ${sellerStats.totalProducts} (${sellerStats.activeProducts} actifs)`);
    console.log(`- Commandes: ${sellerStats.totalOrders} (${sellerStats.pendingOrders} en attente, ${sellerStats.deliveredOrders} livrées)`);
    console.log(`- Chiffre d'affaires: ${sellerStats.totalRevenue[0]?.total || 0} FCFA`);

    console.log('\n👑 Admin:');
    console.log(`- Utilisateurs: ${adminStats.totalUsers}`);
    console.log(`- Produits: ${adminStats.totalProducts}`);
    console.log(`- Commandes: ${adminStats.totalOrders}`);
    console.log(`- Chiffre d'affaires total: ${adminStats.totalRevenue[0]?.total || 0} FCFA`);

    console.log('\n🎉 Tous les tableaux de bord sont maintenant activés !');
    console.log('\n🔑 Comptes de test:');
    console.log('👤 Utilisateur: user@test.com / password');
    console.log('🏪 Vendeur: seller@test.com / password');
    console.log('👑 Admin: admin@africa-export.com / password');

  } catch (error) {
    console.error('❌ Erreur lors de l\'activation:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

activateAllDashboards();





