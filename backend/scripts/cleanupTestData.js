#!/usr/bin/env node

/**
 * Script de nettoyage des données de test
 * Supprime les données sensibles et les comptes de test
 */

const mongoose = require('mongoose');
require('dotenv').config();

const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

console.log('🧹 Nettoyage des données de test en cours...\n');

async function cleanupTestData() {
  try {
    // Connexion à MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Supprimer les utilisateurs de test
    const testEmails = [
      'test@example.com',
      'seller@example.com',
      'admin@africa-export.com',
      'vendeur@africa-export.com',
      'vendeur2@africa-export.com',
      'user@africa-export.com',
    ];

    console.log('🗑️ Suppression des utilisateurs de test...');
    const deletedUsers = await User.deleteMany({
      email: { $in: testEmails },
    });
    console.log(`✅ ${deletedUsers.deletedCount} utilisateurs de test supprimés`);

    // Supprimer les produits de test
    console.log('🗑️ Suppression des produits de test...');
    const deletedProducts = await Product.deleteMany({
      name: { $regex: /test|exemple|sample/i },
    });
    console.log(`✅ ${deletedProducts.deletedCount} produits de test supprimés`);

    // Supprimer les commandes de test
    console.log('🗑️ Suppression des commandes de test...');
    const deletedOrders = await Order.deleteMany({
      orderNumber: { $regex: /test|exemple/i },
    });
    console.log(`✅ ${deletedOrders.deletedCount} commandes de test supprimées`);

    // Supprimer les utilisateurs avec des mots de passe faibles
    console.log('🔒 Suppression des utilisateurs avec des mots de passe faibles...');
    const weakPasswordUsers = await User.find({
      $or: [
        { email: { $regex: /test|demo|example/i } },
        { firstName: { $regex: /test|demo|example/i } },
        { lastName: { $regex: /test|demo|example/i } },
      ],
    });

    if (weakPasswordUsers.length > 0) {
      const deletedWeakUsers = await User.deleteMany({
        _id: { $in: weakPasswordUsers.map((u) => u._id) },
      });
      console.log(`✅ ${deletedWeakUsers.deletedCount} utilisateurs avec des données faibles supprimés`);
    }

    // Nettoyer les tokens expirés
    console.log('🔑 Nettoyage des tokens expirés...');
    const now = new Date();

    const expiredResetTokens = await User.updateMany(
      { resetPasswordExpires: { $lt: now } },
      { $unset: { resetPasswordToken: 1, resetPasswordExpires: 1 } },
    );
    console.log('✅ Tokens de réinitialisation expirés nettoyés');

    const expiredVerificationTokens = await User.updateMany(
      { emailVerificationExpires: { $lt: now } },
      { $unset: { emailVerificationToken: 1, emailVerificationExpires: 1 } },
    );
    console.log('✅ Tokens de vérification expirés nettoyés');

    // Statistiques finales
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();

    console.log('\n📊 Statistiques après nettoyage :');
    console.log(`👥 Utilisateurs : ${totalUsers}`);
    console.log(`📦 Produits : ${totalProducts}`);
    console.log(`📋 Commandes : ${totalOrders}`);

    console.log('\n🎉 Nettoyage terminé avec succès !');
    console.log('✅ Toutes les données de test ont été supprimées');
    console.log('✅ Les tokens expirés ont été nettoyés');
    console.log('✅ La base de données est maintenant propre');
  } catch (error) {
    console.error('❌ Erreur lors du nettoyage:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Connexion MongoDB fermée');
  }
}

// Exécuter le nettoyage
cleanupTestData();










