// Script d'initialisation MongoDB pour Africa Export Platform
// À lancer avec: node backend/scripts/initData.js

const mongoose = require('mongoose');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/africa-export';

async function main() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connecté à MongoDB:', MONGODB_URI);

  // Création d'un admin (si inexistant)
  let admin = await User.findOne({ email: 'admin@africa-export.com' });
  if (!admin) {
    admin = await User.create({
      firstName: 'Admin',
      lastName: 'System',
      email: 'admin@africa-export.com',
      password: 'Admin123!',
      role: 'admin',
      createdAt: new Date(),
    });
    console.log('Admin créé');
  } else {
    console.log('Admin déjà existant');
  }

  // Création d'un vendeur (si inexistant)
  let seller = await User.findOne({ email: 'vendeur@africa-export.com' });
  if (!seller) {
    seller = await User.create({
      firstName: 'Vendeur',
      lastName: 'Export',
      email: 'vendeur@africa-export.com',
      password: 'Vendeur123!',
      role: 'seller',
      company: 'Export Afrique',
      createdAt: new Date(),
    });
    console.log('Vendeur créé');
  } else {
    console.log('Vendeur déjà existant');
  }

  // Création d'un acheteur (si inexistant)
  let buyer = await User.findOne({ email: 'acheteur@africa-export.com' });
  if (!buyer) {
    buyer = await User.create({
      firstName: 'Acheteur',
      lastName: 'Import',
      email: 'acheteur@africa-export.com',
      password: 'Acheteur123!',
      role: 'user',
      createdAt: new Date(),
    });
    console.log('Acheteur créé');
  } else {
    console.log('Acheteur déjà existant');
  }

  // Création de produits (si inexistant)
  let product1 = await Product.findOne({ name: 'Mangues du Sénégal', seller: seller._id });
  if (!product1) {
    product1 = await Product.create({
      name: 'Mangues du Sénégal',
      price: 5000,
      seller: seller._id,
      status: 'approved',
      createdAt: new Date(),
    });
    console.log('Produit Mangues du Sénégal créé');
  } else {
    console.log('Produit Mangues du Sénégal déjà existant');
  }

  let product2 = await Product.findOne({ name: 'Riz du Mali', seller: seller._id });
  if (!product2) {
    product2 = await Product.create({
      name: 'Riz du Mali',
      price: 3500,
      seller: seller._id,
      status: 'approved',
      createdAt: new Date(),
    });
    console.log('Produit Riz du Mali créé');
  } else {
    console.log('Produit Riz du Mali déjà existant');
  }

  // Création de commandes (si inexistant)
  const order1 = await Order.findOne({ user: buyer._id, seller: seller._id, productName: product1.name });
  if (!order1) {
    await Order.create({
      user: buyer._id,
      seller: seller._id,
      productName: product1.name,
      totalPrice: product1.price,
      status: 'delivered',
      createdAt: new Date(),
    });
    console.log('Commande Mangues du Sénégal créée');
  } else {
    console.log('Commande Mangues du Sénégal déjà existante');
  }

  const order2 = await Order.findOne({ user: buyer._id, seller: seller._id, productName: product2.name });
  if (!order2) {
    await Order.create({
      user: buyer._id,
      seller: seller._id,
      productName: product2.name,
      totalPrice: product2.price,
      status: 'pending',
      createdAt: new Date(),
    });
    console.log('Commande Riz du Mali créée');
  } else {
    console.log('Commande Riz du Mali déjà existante');
  }

  console.log('Données de test insérées !');
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Erreur lors de l’initialisation :', err);
  process.exit(1);
});
