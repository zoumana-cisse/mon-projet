const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Middleware d'authentification
 * Vérifie le token JWT et ajoute l'utilisateur à req.user
 */
const auth = async (req, res, next) => {
  try {
    // Récupérer le token depuis les headers
    const authHeader = req.header('Authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Token d\'accès requis'
      });
    }

    const token = authHeader.replace('Bearer ', '');

    // Vérifier que le token n'est pas vide
    if (!token || token.trim() === '') {
      return res.status(401).json({
        success: false,
        message: 'Token invalide'
      });
    }

    // Vérifier le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Vérifier que le token contient un userId
    if (!decoded.userId) {
      return res.status(401).json({
        success: false,
        message: 'Token invalide'
      });
    }
    
    // Récupérer l'utilisateur
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Token invalide'
      });
    }

    // Vérifier si le compte est actif
    if (user.isDeleted) {
      return res.status(401).json({
        success: false,
        message: 'Compte désactivé'
      });
    }

    // Vérifier si le compte est vérifié (temporairement désactivé)
    // if (!user.isVerified) {
    //   return res.status(403).json({
    //     success: false,
    //     message: 'Compte non vérifié. Veuillez vérifier votre email.'
    //   });
    // }

    // Ajouter l'utilisateur à la requête
    req.user = user;
    next();
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Erreur d\'authentification:', error);
    }
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Token invalide'
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expiré'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Erreur d\'authentification'
    });
  }
};

/**
 * Middleware pour vérifier les rôles
 * Utilise auth() en premier, puis vérifie le rôle
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentification requise'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Accès non autorisé'
      });
    }

    next();
  };
};

/**
 * Middleware pour vérifier si l'utilisateur est propriétaire de la ressource
 * Utilise auth() en premier
 */
const isOwner = (modelName) => {
  return async (req, res, next) => {
    try {
      const Model = require(`../models/${modelName}`);
      const resourceId = req.params.id;
      
      // Valider l'ID MongoDB
      if (!resourceId || !require('mongoose').Types.ObjectId.isValid(resourceId)) {
        return res.status(400).json({
          success: false,
          message: 'ID de ressource invalide'
        });
      }
      
      const resource = await Model.findById(resourceId);
      
      if (!resource) {
        return res.status(404).json({
          success: false,
          message: 'Ressource non trouvée'
        });
      }

      // Vérifier si l'utilisateur est propriétaire ou admin
      const isOwner = resource.user && resource.user.toString() === req.user.id;
      const isSellerOwner = resource.seller && resource.seller.toString() === req.user.id;
      const isAdmin = req.user.role === 'admin';

      if (!isOwner && !isSellerOwner && !isAdmin) {
        return res.status(403).json({
          success: false,
          message: 'Vous n\'êtes pas autorisé à accéder à cette ressource'
        });
      }

      next();
    } catch (error) {
      if (process.env.NODE_ENV === 'development') {
        console.error('Erreur lors de la vérification de propriété:', error);
      }
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la vérification des autorisations'
      });
    }
  };
};

/**
 * Middleware pour vérifier si l'utilisateur peut voir une commande
 * Les acheteurs peuvent voir leurs commandes, les vendeurs peuvent voir les commandes de leurs produits
 */
const canViewOrder = async (req, res, next) => {
  try {
    const Order = require('../models/Order');
    const orderId = req.params.id;
    
    // Valider l'ID MongoDB
    if (!orderId || !require('mongoose').Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({
        success: false,
        message: 'ID de commande invalide'
      });
    }
    
    const order = await Order.findById(orderId)
      .populate('user', 'firstName lastName')
      .populate('seller', 'firstName lastName');
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée'
      });
    }

    // Vérifier les autorisations
    const isBuyer = order.user._id.toString() === req.user.id;
    const isSeller = order.seller._id.toString() === req.user.id;
    const isAdmin = req.user.role === 'admin';

    if (!isBuyer && !isSeller && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'êtes pas autorisé à voir cette commande'
      });
    }

    req.order = order;
    next();
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Erreur lors de la vérification des autorisations de commande:', error);
    }
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la vérification des autorisations'
    });
  }
};

/**
 * Middleware pour vérifier si l'utilisateur peut modifier un produit
 * Seul le vendeur propriétaire ou l'admin peut modifier
 */
const canEditProduct = async (req, res, next) => {
  try {
    const Product = require('../models/Product');
    const productId = req.params.id;
    
    // Valider l'ID MongoDB
    if (!productId || !require('mongoose').Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: 'ID de produit invalide'
      });
    }
    
    const product = await Product.findById(productId);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé'
      });
    }

    // Vérifier les autorisations
    const isOwner = product.seller.toString() === req.user.id;
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'êtes pas autorisé à modifier ce produit'
      });
    }

    req.product = product;
    next();
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Erreur lors de la vérification des autorisations de produit:', error);
    }
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la vérification des autorisations'
    });
  }
};

module.exports = {
  auth,
  authorize,
  isOwner,
  canViewOrder,
  canEditProduct
}; 