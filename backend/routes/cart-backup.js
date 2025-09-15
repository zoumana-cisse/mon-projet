const express = require('express');
const cartController = require('../controllers/cartController');
const auth = require('../middleware/auth');

const router = express.Router();

// Middleware de validation simple
const validateAddToCart = (req, res, next) => {
  const { productId, quantity } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  if (!quantity || !Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({
      success: false,
      message: 'La quantité doit être un nombre entier positif'
    });
  }
  
  next();
};

const validateRemoveFromCart = (req, res, next) => {
  const { productId } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  next();
};

// Routes du panier
router.post('/add', auth, validateAddToCart, cartController.addToCart);
router.get('/', auth, cartController.getCart);
router.delete('/remove', auth, validateRemoveFromCart, cartController.removeFromCart);

module.exports = router;

const auth = require('../middleware/auth');

const router = express.Router();

// Middleware de validation simple
const validateAddToCart = (req, res, next) => {
  const { productId, quantity } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  if (!quantity || !Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({
      success: false,
      message: 'La quantité doit être un nombre entier positif'
    });
  }
  
  next();
};

const validateRemoveFromCart = (req, res, next) => {
  const { productId } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  next();
};

// Routes du panier
router.post('/add', auth, validateAddToCart, cartController.addToCart);
router.get('/', auth, cartController.getCart);
router.delete('/remove', auth, validateRemoveFromCart, cartController.removeFromCart);

module.exports = router;



const auth = require('../middleware/auth');

const router = express.Router();

// Middleware de validation simple
const validateAddToCart = (req, res, next) => {
  const { productId, quantity } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  if (!quantity || !Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({
      success: false,
      message: 'La quantité doit être un nombre entier positif'
    });
  }
  
  next();
};

const validateRemoveFromCart = (req, res, next) => {
  const { productId } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  next();
};

// Routes du panier
router.post('/add', auth, validateAddToCart, cartController.addToCart);
router.get('/', auth, cartController.getCart);
router.delete('/remove', auth, validateRemoveFromCart, cartController.removeFromCart);

module.exports = router;

const auth = require('../middleware/auth');

const router = express.Router();

// Middleware de validation simple
const validateAddToCart = (req, res, next) => {
  const { productId, quantity } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  if (!quantity || !Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({
      success: false,
      message: 'La quantité doit être un nombre entier positif'
    });
  }
  
  next();
};

const validateRemoveFromCart = (req, res, next) => {
  const { productId } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  next();
};

// Routes du panier
router.post('/add', auth, validateAddToCart, cartController.addToCart);
router.get('/', auth, cartController.getCart);
router.delete('/remove', auth, validateRemoveFromCart, cartController.removeFromCart);

module.exports = router;







const auth = require('../middleware/auth');

const router = express.Router();

// Middleware de validation simple
const validateAddToCart = (req, res, next) => {
  const { productId, quantity } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  if (!quantity || !Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({
      success: false,
      message: 'La quantité doit être un nombre entier positif'
    });
  }
  
  next();
};

const validateRemoveFromCart = (req, res, next) => {
  const { productId } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  next();
};

// Routes du panier
router.post('/add', auth, validateAddToCart, cartController.addToCart);
router.get('/', auth, cartController.getCart);
router.delete('/remove', auth, validateRemoveFromCart, cartController.removeFromCart);

module.exports = router;

const auth = require('../middleware/auth');

const router = express.Router();

// Middleware de validation simple
const validateAddToCart = (req, res, next) => {
  const { productId, quantity } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  if (!quantity || !Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({
      success: false,
      message: 'La quantité doit être un nombre entier positif'
    });
  }
  
  next();
};

const validateRemoveFromCart = (req, res, next) => {
  const { productId } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  next();
};

// Routes du panier
router.post('/add', auth, validateAddToCart, cartController.addToCart);
router.get('/', auth, cartController.getCart);
router.delete('/remove', auth, validateRemoveFromCart, cartController.removeFromCart);

module.exports = router;



const auth = require('../middleware/auth');

const router = express.Router();

// Middleware de validation simple
const validateAddToCart = (req, res, next) => {
  const { productId, quantity } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  if (!quantity || !Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({
      success: false,
      message: 'La quantité doit être un nombre entier positif'
    });
  }
  
  next();
};

const validateRemoveFromCart = (req, res, next) => {
  const { productId } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  next();
};

// Routes du panier
router.post('/add', auth, validateAddToCart, cartController.addToCart);
router.get('/', auth, cartController.getCart);
router.delete('/remove', auth, validateRemoveFromCart, cartController.removeFromCart);

module.exports = router;

const auth = require('../middleware/auth');

const router = express.Router();

// Middleware de validation simple
const validateAddToCart = (req, res, next) => {
  const { productId, quantity } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  if (!quantity || !Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({
      success: false,
      message: 'La quantité doit être un nombre entier positif'
    });
  }
  
  next();
};

const validateRemoveFromCart = (req, res, next) => {
  const { productId } = req.body;
  
  if (!productId || typeof productId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de produit invalide'
    });
  }
  
  next();
};

// Routes du panier
router.post('/add', auth, validateAddToCart, cartController.addToCart);
router.get('/', auth, cartController.getCart);
router.delete('/remove', auth, validateRemoveFromCart, cartController.removeFromCart);

module.exports = router;










