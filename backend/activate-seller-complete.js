const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
require('dotenv').config();

const activateSellerComplete = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Trouver le vendeur Cece
    const seller = await User.findOne({ email: 'ceceduonamou1@gmail.com' });
    if (!seller) {
      console.log('❌ Vendeur Cece non trouvé');
      return;
    }

    console.log('👤 Vendeur trouvé:', seller.firstName, seller.lastName);

    // 1. Créer des produits pour le vendeur
    const products = [
      {
        name: 'Café Arabica Premium',
        description: 'Café arabica de qualité supérieure, torréfié artisanalement',
        price: 15000,
        category: 'Boissons',
        stock: 50,
        images: ['https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400'],
        seller: seller._id,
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
        seller: seller._id,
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
        seller: seller._id,
        status: 'approved',
        isAvailable: true
      },
      {
        name: 'Miel de Fleurs Sauvages',
        description: 'Miel naturel récolté dans les forêts d\'Afrique de l\'Ouest',
        price: 9500,
        category: 'Alimentation',
        stock: 40,
        images: ['https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400'],
        seller: seller._id,
        status: 'approved',
        isAvailable: true
      },
      {
        name: 'Tissu Wax Authentique',
        description: 'Tissu wax traditionnel, motifs africains authentiques',
        price: 18000,
        category: 'Textile',
        stock: 20,
        images: ['https://images.unsplash.com/photo-1583391733956-6c78276477e1?w=400'],
        seller: seller._id,
        status: 'approved',
        isAvailable: true
      }
    ];

    // Supprimer les anciens produits du vendeur
    await Product.deleteMany({ seller: seller._id });
    console.log('🗑️ Anciens produits supprimés');

    // Créer les nouveaux produits
    const createdProducts = await Product.insertMany(products);
    console.log(`✅ ${createdProducts.length} produits créés pour le vendeur`);

    // 2. Créer des utilisateurs clients
    const clients = [
      {
        firstName: 'Marie',
        lastName: 'Kouassi',
        email: 'marie.kouassi@email.com',
        password: '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
        role: 'user',
        phone: '+2250712345678',
        address: {
          street: '123 Rue des Cocotiers',
          city: 'Abidjan',
          country: 'Côte d\'Ivoire'
        }
      },
      {
        firstName: 'Jean',
        lastName: 'Traoré',
        email: 'jean.traore@email.com',
        password: '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
        role: 'user',
        phone: '+2250598765432',
        address: {
          street: '456 Avenue de la Paix',
          city: 'Yamoussoukro',
          country: 'Côte d\'Ivoire'
        }
      },
      {
        firstName: 'Fatou',
        lastName: 'Diabaté',
        email: 'fatou.diabate@email.com',
        password: '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
        role: 'user',
        phone: '+2250123456789',
        address: {
          street: '789 Boulevard de la République',
          city: 'Bouaké',
          country: 'Côte d\'Ivoire'
        }
      }
    ];

    // Supprimer les anciens clients
    await User.deleteMany({ role: 'user' });
    console.log('🗑️ Anciens clients supprimés');

    // Créer les nouveaux clients
    const createdClients = await User.insertMany(clients);
    console.log(`✅ ${createdClients.length} clients créés`);

    // 3. Créer des commandes pour activer les statistiques
    const generateOrderNumber = () => 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();
    
    const orders = [
      {
        orderNumber: generateOrderNumber(),
        user: createdClients[0]._id,
        items: [
          {
            product: createdProducts[0]._id,
            quantity: 2,
            unitPrice: createdProducts[0].price,
            totalPrice: createdProducts[0].price * 2,
            unit: 'kg',
            seller: seller._id
          },
          {
            product: createdProducts[1]._id,
            quantity: 1,
            unitPrice: createdProducts[1].price,
            totalPrice: createdProducts[1].price,
            unit: 'kg',
            seller: seller._id
          }
        ],
        subtotal: (createdProducts[0].price * 2) + createdProducts[1].price,
        totalAmount: (createdProducts[0].price * 2) + createdProducts[1].price,
        commissionAmount: ((createdProducts[0].price * 2) + createdProducts[1].price) * 0.05,
        status: 'delivered',
        shippingAddress: {
          firstName: createdClients[0].firstName,
          lastName: createdClients[0].lastName,
          phone: createdClients[0].phone,
          street: createdClients[0].address.street,
          city: createdClients[0].address.city,
          country: createdClients[0].address.country
        },
        paymentMethod: 'orange_money'
      },
      {
        orderNumber: generateOrderNumber(),
        user: createdClients[1]._id,
        items: [
          {
            product: createdProducts[2]._id,
            quantity: 3,
            unitPrice: createdProducts[2].price,
            totalPrice: createdProducts[2].price * 3,
            unit: 'L',
            seller: seller._id
          }
        ],
        subtotal: createdProducts[2].price * 3,
        totalAmount: createdProducts[2].price * 3,
        commissionAmount: (createdProducts[2].price * 3) * 0.05,
        status: 'delivered',
        shippingAddress: {
          firstName: createdClients[1].firstName,
          lastName: createdClients[1].lastName,
          phone: createdClients[1].phone,
          street: createdClients[1].address.street,
          city: createdClients[1].address.city,
          country: createdClients[1].address.country
        },
        paymentMethod: 'bank_transfer'
      },
      {
        orderNumber: generateOrderNumber(),
        user: createdClients[2]._id,
        items: [
          {
            product: createdProducts[3]._id,
            quantity: 2,
            unitPrice: createdProducts[3].price,
            totalPrice: createdProducts[3].price * 2,
            unit: 'kg',
            seller: seller._id
          },
          {
            product: createdProducts[4]._id,
            quantity: 1,
            unitPrice: createdProducts[4].price,
            totalPrice: createdProducts[4].price,
            unit: 'm',
            seller: seller._id
          }
        ],
        subtotal: (createdProducts[3].price * 2) + createdProducts[4].price,
        totalAmount: (createdProducts[3].price * 2) + createdProducts[4].price,
        commissionAmount: ((createdProducts[3].price * 2) + createdProducts[4].price) * 0.05,
        status: 'pending',
        shippingAddress: {
          firstName: createdClients[2].firstName,
          lastName: createdClients[2].lastName,
          phone: createdClients[2].phone,
          street: createdClients[2].address.street,
          city: createdClients[2].address.city,
          country: createdClients[2].address.country
        },
        paymentMethod: 'mtn_mobile_money'
      },
      {
        orderNumber: generateOrderNumber(),
        user: createdClients[0]._id,
        items: [
          {
            product: createdProducts[0]._id,
            quantity: 1,
            unitPrice: createdProducts[0].price,
            totalPrice: createdProducts[0].price,
            unit: 'kg',
            seller: seller._id
          }
        ],
        subtotal: createdProducts[0].price,
        totalAmount: createdProducts[0].price,
        commissionAmount: createdProducts[0].price * 0.05,
        status: 'processing',
        shippingAddress: {
          firstName: createdClients[0].firstName,
          lastName: createdClients[0].lastName,
          phone: createdClients[0].phone,
          street: createdClients[0].address.street,
          city: createdClients[0].address.city,
          country: createdClients[0].address.country
        },
        paymentMethod: 'wave'
      }
    ];

    // Supprimer les anciennes commandes
    await Order.deleteMany({});
    console.log('🗑️ Anciennes commandes supprimées');

    // Créer les nouvelles commandes
    const createdOrders = await Order.insertMany(orders);
    console.log(`✅ ${createdOrders.length} commandes créées`);

    // 4. Afficher les statistiques finales (en utilisant la bonne structure)
    const stats = {
      products: await Product.countDocuments({ seller: seller._id }),
      activeProducts: await Product.countDocuments({ seller: seller._id, isAvailable: true }),
      totalOrders: await Order.countDocuments({ 'items.seller': seller._id }),
      pendingOrders: await Order.countDocuments({ 'items.seller': seller._id, status: 'pending' }),
      deliveredOrders: await Order.countDocuments({ 'items.seller': seller._id, status: 'delivered' }),
      processingOrders: await Order.countDocuments({ 'items.seller': seller._id, status: 'processing' }),
      totalRevenue: await Order.aggregate([
        { $match: { 'items.seller': seller._id, status: 'delivered' } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ])
    };

    console.log('\n📊 Statistiques du vendeur activées:');
    console.log(`- Produits: ${stats.products} (${stats.activeProducts} actifs)`);
    console.log(`- Commandes totales: ${stats.totalOrders}`);
    console.log(`- Commandes en attente: ${stats.pendingOrders}`);
    console.log(`- Commandes livrées: ${stats.deliveredOrders}`);
    console.log(`- Commandes en cours: ${stats.processingOrders}`);
    console.log(`- Chiffre d'affaires: ${stats.totalRevenue[0]?.total || 0} FCFA`);

    console.log('\n🎉 Compte vendeur activé avec succès !');
    console.log('Vous pouvez maintenant voir des données dans votre tableau de bord.');

  } catch (error) {
    console.error('❌ Erreur lors de l\'activation:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

activateSellerComplete();





