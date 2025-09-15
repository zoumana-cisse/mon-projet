const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config();

const createTestProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Supprimer les produits existants
    await Product.deleteMany({});
    console.log('🗑️ Produits existants supprimés');

    const testProducts = [
      {
        name: 'Riz Basmati Premium',
        description: 'Riz basmati de qualité supérieure, cultivé au Sénégal. Grains longs et parfumés.',
        price: 2500,
        category: 'cereals',
        images: ['https://via.placeholder.com/400x300/4ade80/ffffff?text=Riz+Basmati'],
        stock: 100,
        unit: 'kg',
        origin: 'Sénégal',
        seller: '507f1f77bcf86cd799439011', // ID fictif
        featured: true,
        specifications: {
          quality: 'Premium',
          packaging: 'Sac de 25kg',
          certification: 'Bio',
        },
      },
      {
        name: 'Haricot Niébé',
        description: 'Haricot niébé traditionnel, riche en protéines. Idéal pour les plats africains.',
        price: 1800,
        category: 'legumes',
        images: ['https://via.placeholder.com/400x300/f59e0b/ffffff?text=Haricot+Niebe'],
        stock: 75,
        unit: 'kg',
        origin: 'Mali',
        seller: '507f1f77bcf86cd799439012',
        featured: true,
        specifications: {
          quality: 'Extra',
          packaging: 'Sac de 50kg',
          certification: 'Naturel',
        },
      },
      {
        name: 'Fonio Blanc',
        description: 'Fonio blanc, céréale ancestrale d\'Afrique de l\'Ouest. Sans gluten et nutritif.',
        price: 3200,
        category: 'cereals',
        images: ['https://via.placeholder.com/400x300/8b5cf6/ffffff?text=Fonio+Blanc'],
        stock: 50,
        unit: 'kg',
        origin: 'Guinée',
        seller: '507f1f77bcf86cd799439013',
        featured: true,
        specifications: {
          quality: 'Premium',
          packaging: 'Sac de 25kg',
          certification: 'Bio',
        },
      },
      {
        name: 'Mangue Séchée',
        description: 'Mangues séchées naturellement, sans additifs. Goût authentique et sucré.',
        price: 4500,
        category: 'fruits',
        images: ['https://via.placeholder.com/400x300/f97316/ffffff?text=Mangue+Sechee'],
        stock: 30,
        unit: 'kg',
        origin: 'Burkina Faso',
        seller: '507f1f77bcf86cd799439014',
        featured: false,
        specifications: {
          quality: 'Premium',
          packaging: 'Carton de 10kg',
          certification: 'Bio',
        },
      },
      {
        name: 'Piment Rouge Séché',
        description: 'Piment rouge séché, très parfumé. Indispensable pour la cuisine africaine.',
        price: 6000,
        category: 'spices',
        images: ['https://via.placeholder.com/400x300/dc2626/ffffff?text=Piment+Rouge'],
        stock: 25,
        unit: 'kg',
        origin: 'Sénégal',
        seller: '507f1f77bcf86cd799439015',
        featured: false,
        specifications: {
          quality: 'Extra Fort',
          packaging: 'Sac de 5kg',
          certification: 'Naturel',
        },
      },
      {
        name: 'Huile de Palme Rouge',
        description: 'Huile de palme rouge traditionnelle, extraite à froid. Riche en vitamines.',
        price: 3800,
        category: 'processed',
        images: ['https://via.placeholder.com/400x300/ea580c/ffffff?text=Huile+Palme'],
        stock: 40,
        unit: 'litre',
        origin: 'Côte d\'Ivoire',
        seller: '507f1f77bcf86cd799439016',
        featured: true,
        specifications: {
          quality: 'Premium',
          packaging: 'Bidon de 20L',
          certification: 'Naturel',
        },
      },
      {
        name: 'Mil Rouge',
        description: 'Mil rouge, céréale résistante à la sécheresse. Base alimentaire traditionnelle.',
        price: 2200,
        category: 'cereals',
        images: ['https://via.placeholder.com/400x300/b91c1c/ffffff?text=Mil+Rouge'],
        stock: 80,
        unit: 'kg',
        origin: 'Niger',
        seller: '507f1f77bcf86cd799439017',
        featured: false,
        specifications: {
          quality: 'Standard',
          packaging: 'Sac de 50kg',
          certification: 'Naturel',
        },
      },
      {
        name: 'Arachide Décortiquée',
        description: 'Arachides décortiquées, calibre supérieur. Parfaites pour l\'export.',
        price: 2800,
        category: 'legumes',
        images: ['https://via.placeholder.com/400x300/d97706/ffffff?text=Arachide'],
        stock: 120,
        unit: 'kg',
        origin: 'Sénégal',
        seller: '507f1f77bcf86cd799439018',
        featured: true,
        specifications: {
          quality: 'Export',
          packaging: 'Sac de 25kg',
          certification: 'Aflatoxine contrôlée',
        },
      },
    ];

    // Créer les produits
    for (const productData of testProducts) {
      const product = new Product(productData);
      await product.save();
      console.log(`✅ Produit créé: ${product.name}`);
    }

    console.log('🎉 Tous les produits de test ont été créés avec succès!');
    console.log(`📦 ${testProducts.length} produits ajoutés à la base de données`);
  } catch (error) {
    console.error('❌ Erreur lors de la création des produits:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Connexion MongoDB fermée');
    process.exit(0);
  }
};

createTestProducts();
