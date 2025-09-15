const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

async function createTestOrders() {
  try {
    console.log('🔌 Connexion à MongoDB...');
    await mongoose.connect('mongodb://localhost:27017/africa-export');
    console.log('✅ MongoDB connecté');

    // Récupérer des utilisateurs et produits existants
    const buyers = await User.find({ role: 'buyer' }).limit(3);
    const sellers = await User.find({ role: 'seller' }).limit(2);
    const products = await Product.find({ status: { $in: ['approved', 'active'] } }).limit(10);

    console.log(`👥 Acheteurs trouvés: ${buyers.length}`);
    console.log(`🏪 Vendeurs trouvés: ${sellers.length}`);
    console.log(`📦 Produits trouvés: ${products.length}`);

    if (buyers.length === 0 || sellers.length === 0 || products.length === 0) {
      console.log('❌ Pas assez de données pour créer des commandes');
      return;
    }

    // Créer des commandes de test
    const orders = [];
    const statuses = ['pending', 'processing', 'delivered', 'cancelled'];
    
    for (let i = 0; i < 15; i++) {
      const buyer = buyers[Math.floor(Math.random() * buyers.length)];
      const seller = sellers[Math.floor(Math.random() * sellers.length)];
      const sellerProducts = products.filter(p => p.seller.toString() === seller._id.toString());
      
      if (sellerProducts.length === 0) continue;

      const numItems = Math.floor(Math.random() * 3) + 1; // 1-3 articles
      const items = [];
      let totalAmount = 0;

      for (let j = 0; j < numItems; j++) {
        const product = sellerProducts[Math.floor(Math.random() * sellerProducts.length)];
        const quantity = Math.floor(Math.random() * 3) + 1;
        const itemTotal = product.price * quantity;
        
        items.push({
          product: product._id,
          seller: seller._id,
          quantity: quantity,
          unitPrice: product.price,
          totalPrice: itemTotal,
          unit: product.unit || 'kg'
        });
        
        totalAmount += itemTotal;
      }

      const order = new Order({
        orderNumber: `ORD-${Date.now()}-${i}`,
        user: buyer._id,
        items: items,
        subtotal: totalAmount,
        totalAmount: totalAmount,
        commissionAmount: totalAmount * 0.07, // 7% de commission
        status: statuses[Math.floor(Math.random() * statuses.length)],
        shippingAddress: {
          firstName: buyer.firstName,
          lastName: buyer.lastName,
          phone: buyer.phone || '+225123456789',
          street: `${Math.floor(Math.random() * 100)} Rue de la Paix`,
          city: 'Abidjan',
          country: 'Côte d\'Ivoire',
          postalCode: '00225'
        },
        paymentMethod: 'orange_money',
        paymentStatus: 'paid',
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000) // Derniers 30 jours
      });

      orders.push(order);
    }

    // Sauvegarder les commandes
    await Order.insertMany(orders);
    console.log(`✅ ${orders.length} commandes créées avec succès!`);

    // Afficher un résumé
    const orderStats = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    console.log('\n📊 Résumé des commandes:');
    orderStats.forEach(stat => {
      console.log(`  ${stat._id}: ${stat.count}`);
    });

    const totalRevenue = await Order.aggregate([
      { $match: { status: 'delivered' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    console.log(`💰 Chiffre d'affaires total: ${totalRevenue[0]?.total || 0} F CFA`);

  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Déconnecté de MongoDB');
  }
}

createTestOrders();



const Product = require('./models/Product');
const Order = require('./models/Order');

async function createTestOrders() {
  try {
    console.log('🔌 Connexion à MongoDB...');
    await mongoose.connect('mongodb://localhost:27017/africa-export');
    console.log('✅ MongoDB connecté');

    // Récupérer des utilisateurs et produits existants
    const buyers = await User.find({ role: 'buyer' }).limit(3);
    const sellers = await User.find({ role: 'seller' }).limit(2);
    const products = await Product.find({ status: { $in: ['approved', 'active'] } }).limit(10);

    console.log(`👥 Acheteurs trouvés: ${buyers.length}`);
    console.log(`🏪 Vendeurs trouvés: ${sellers.length}`);
    console.log(`📦 Produits trouvés: ${products.length}`);

    if (buyers.length === 0 || sellers.length === 0 || products.length === 0) {
      console.log('❌ Pas assez de données pour créer des commandes');
      return;
    }

    // Créer des commandes de test
    const orders = [];
    const statuses = ['pending', 'processing', 'delivered', 'cancelled'];
    
    for (let i = 0; i < 15; i++) {
      const buyer = buyers[Math.floor(Math.random() * buyers.length)];
      const seller = sellers[Math.floor(Math.random() * sellers.length)];
      const sellerProducts = products.filter(p => p.seller.toString() === seller._id.toString());
      
      if (sellerProducts.length === 0) continue;

      const numItems = Math.floor(Math.random() * 3) + 1; // 1-3 articles
      const items = [];
      let totalAmount = 0;

      for (let j = 0; j < numItems; j++) {
        const product = sellerProducts[Math.floor(Math.random() * sellerProducts.length)];
        const quantity = Math.floor(Math.random() * 3) + 1;
        const itemTotal = product.price * quantity;
        
        items.push({
          product: product._id,
          seller: seller._id,
          quantity: quantity,
          unitPrice: product.price,
          totalPrice: itemTotal,
          unit: product.unit || 'kg'
        });
        
        totalAmount += itemTotal;
      }

      const order = new Order({
        orderNumber: `ORD-${Date.now()}-${i}`,
        user: buyer._id,
        items: items,
        subtotal: totalAmount,
        totalAmount: totalAmount,
        commissionAmount: totalAmount * 0.07, // 7% de commission
        status: statuses[Math.floor(Math.random() * statuses.length)],
        shippingAddress: {
          firstName: buyer.firstName,
          lastName: buyer.lastName,
          phone: buyer.phone || '+225123456789',
          street: `${Math.floor(Math.random() * 100)} Rue de la Paix`,
          city: 'Abidjan',
          country: 'Côte d\'Ivoire',
          postalCode: '00225'
        },
        paymentMethod: 'orange_money',
        paymentStatus: 'paid',
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000) // Derniers 30 jours
      });

      orders.push(order);
    }

    // Sauvegarder les commandes
    await Order.insertMany(orders);
    console.log(`✅ ${orders.length} commandes créées avec succès!`);

    // Afficher un résumé
    const orderStats = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    console.log('\n📊 Résumé des commandes:');
    orderStats.forEach(stat => {
      console.log(`  ${stat._id}: ${stat.count}`);
    });

    const totalRevenue = await Order.aggregate([
      { $match: { status: 'delivered' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    console.log(`💰 Chiffre d'affaires total: ${totalRevenue[0]?.total || 0} F CFA`);

  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Déconnecté de MongoDB');
  }
}

createTestOrders();


const Product = require('./models/Product');
const Order = require('./models/Order');

async function createTestOrders() {
  try {
    console.log('🔌 Connexion à MongoDB...');
    await mongoose.connect('mongodb://localhost:27017/africa-export');
    console.log('✅ MongoDB connecté');

    // Récupérer des utilisateurs et produits existants
    const buyers = await User.find({ role: 'buyer' }).limit(3);
    const sellers = await User.find({ role: 'seller' }).limit(2);
    const products = await Product.find({ status: { $in: ['approved', 'active'] } }).limit(10);

    console.log(`👥 Acheteurs trouvés: ${buyers.length}`);
    console.log(`🏪 Vendeurs trouvés: ${sellers.length}`);
    console.log(`📦 Produits trouvés: ${products.length}`);

    if (buyers.length === 0 || sellers.length === 0 || products.length === 0) {
      console.log('❌ Pas assez de données pour créer des commandes');
      return;
    }

    // Créer des commandes de test
    const orders = [];
    const statuses = ['pending', 'processing', 'delivered', 'cancelled'];
    
    for (let i = 0; i < 15; i++) {
      const buyer = buyers[Math.floor(Math.random() * buyers.length)];
      const seller = sellers[Math.floor(Math.random() * sellers.length)];
      const sellerProducts = products.filter(p => p.seller.toString() === seller._id.toString());
      
      if (sellerProducts.length === 0) continue;

      const numItems = Math.floor(Math.random() * 3) + 1; // 1-3 articles
      const items = [];
      let totalAmount = 0;

      for (let j = 0; j < numItems; j++) {
        const product = sellerProducts[Math.floor(Math.random() * sellerProducts.length)];
        const quantity = Math.floor(Math.random() * 3) + 1;
        const itemTotal = product.price * quantity;
        
        items.push({
          product: product._id,
          seller: seller._id,
          quantity: quantity,
          unitPrice: product.price,
          totalPrice: itemTotal,
          unit: product.unit || 'kg'
        });
        
        totalAmount += itemTotal;
      }

      const order = new Order({
        orderNumber: `ORD-${Date.now()}-${i}`,
        user: buyer._id,
        items: items,
        subtotal: totalAmount,
        totalAmount: totalAmount,
        commissionAmount: totalAmount * 0.07, // 7% de commission
        status: statuses[Math.floor(Math.random() * statuses.length)],
        shippingAddress: {
          firstName: buyer.firstName,
          lastName: buyer.lastName,
          phone: buyer.phone || '+225123456789',
          street: `${Math.floor(Math.random() * 100)} Rue de la Paix`,
          city: 'Abidjan',
          country: 'Côte d\'Ivoire',
          postalCode: '00225'
        },
        paymentMethod: 'orange_money',
        paymentStatus: 'paid',
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000) // Derniers 30 jours
      });

      orders.push(order);
    }

    // Sauvegarder les commandes
    await Order.insertMany(orders);
    console.log(`✅ ${orders.length} commandes créées avec succès!`);

    // Afficher un résumé
    const orderStats = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    console.log('\n📊 Résumé des commandes:');
    orderStats.forEach(stat => {
      console.log(`  ${stat._id}: ${stat.count}`);
    });

    const totalRevenue = await Order.aggregate([
      { $match: { status: 'delivered' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    console.log(`💰 Chiffre d'affaires total: ${totalRevenue[0]?.total || 0} F CFA`);

  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Déconnecté de MongoDB');
  }
}

createTestOrders();



const Product = require('./models/Product');
const Order = require('./models/Order');

async function createTestOrders() {
  try {
    console.log('🔌 Connexion à MongoDB...');
    await mongoose.connect('mongodb://localhost:27017/africa-export');
    console.log('✅ MongoDB connecté');

    // Récupérer des utilisateurs et produits existants
    const buyers = await User.find({ role: 'buyer' }).limit(3);
    const sellers = await User.find({ role: 'seller' }).limit(2);
    const products = await Product.find({ status: { $in: ['approved', 'active'] } }).limit(10);

    console.log(`👥 Acheteurs trouvés: ${buyers.length}`);
    console.log(`🏪 Vendeurs trouvés: ${sellers.length}`);
    console.log(`📦 Produits trouvés: ${products.length}`);

    if (buyers.length === 0 || sellers.length === 0 || products.length === 0) {
      console.log('❌ Pas assez de données pour créer des commandes');
      return;
    }

    // Créer des commandes de test
    const orders = [];
    const statuses = ['pending', 'processing', 'delivered', 'cancelled'];
    
    for (let i = 0; i < 15; i++) {
      const buyer = buyers[Math.floor(Math.random() * buyers.length)];
      const seller = sellers[Math.floor(Math.random() * sellers.length)];
      const sellerProducts = products.filter(p => p.seller.toString() === seller._id.toString());
      
      if (sellerProducts.length === 0) continue;

      const numItems = Math.floor(Math.random() * 3) + 1; // 1-3 articles
      const items = [];
      let totalAmount = 0;

      for (let j = 0; j < numItems; j++) {
        const product = sellerProducts[Math.floor(Math.random() * sellerProducts.length)];
        const quantity = Math.floor(Math.random() * 3) + 1;
        const itemTotal = product.price * quantity;
        
        items.push({
          product: product._id,
          seller: seller._id,
          quantity: quantity,
          unitPrice: product.price,
          totalPrice: itemTotal,
          unit: product.unit || 'kg'
        });
        
        totalAmount += itemTotal;
      }

      const order = new Order({
        orderNumber: `ORD-${Date.now()}-${i}`,
        user: buyer._id,
        items: items,
        subtotal: totalAmount,
        totalAmount: totalAmount,
        commissionAmount: totalAmount * 0.07, // 7% de commission
        status: statuses[Math.floor(Math.random() * statuses.length)],
        shippingAddress: {
          firstName: buyer.firstName,
          lastName: buyer.lastName,
          phone: buyer.phone || '+225123456789',
          street: `${Math.floor(Math.random() * 100)} Rue de la Paix`,
          city: 'Abidjan',
          country: 'Côte d\'Ivoire',
          postalCode: '00225'
        },
        paymentMethod: 'orange_money',
        paymentStatus: 'paid',
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000) // Derniers 30 jours
      });

      orders.push(order);
    }

    // Sauvegarder les commandes
    await Order.insertMany(orders);
    console.log(`✅ ${orders.length} commandes créées avec succès!`);

    // Afficher un résumé
    const orderStats = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    console.log('\n📊 Résumé des commandes:');
    orderStats.forEach(stat => {
      console.log(`  ${stat._id}: ${stat.count}`);
    });

    const totalRevenue = await Order.aggregate([
      { $match: { status: 'delivered' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    console.log(`💰 Chiffre d'affaires total: ${totalRevenue[0]?.total || 0} F CFA`);

  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Déconnecté de MongoDB');
  }
}

createTestOrders();

