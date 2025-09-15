const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Ajouter un produit au panier
const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, quantity } = req.body;

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }

    const product = await Product.findById(productId);
    if (!product || !product.isAvailable || product.stock < quantity) {
      return res.status(400).json({ 
        success: false, 
        message: 'Produit non disponible ou stock insuffisant' 
      });
    }

    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

    if (itemIndex > -1) {
      // Mettre à jour la quantité
      cart.items[itemIndex].quantity += quantity;
    } else {
      // Ajouter un nouvel article
      cart.items.push({ product: productId, quantity, price: product.price });
    }

    await cart.save();
    res.status(200).json({ success: true, message: 'Produit ajouté au panier', cart });
  } catch (error) {
    console.error('Erreur lors de l\'ajout au panier:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de l\'ajout au panier' });
  }
};

// Obtenir le panier de l'utilisateur
const getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const cart = await Cart.findOne({ user: userId }).populate('items.product', 'name price images unit');

    if (!cart) {
      return res.status(200).json({ 
        success: true, 
        cart: { user: userId, items: [] } 
      });
    }

    res.status(200).json({ success: true, cart });
  } catch (error) {
    console.error('Erreur lors de la récupération du panier:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de la récupération du panier' });
  }
};

// Supprimer un produit du panier
const removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.body;

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ 
        success: false, 
        message: 'Panier non trouvé' 
      });
    }

    cart.items = cart.items.filter(item => item.product.toString() !== productId);

    await cart.save();
    res.status(200).json({ 
      success: true, 
      message: 'Produit supprimé du panier', 
      cart 
    });
  } catch (error) {
    console.error('Erreur lors de la suppression du panier:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur lors de la suppression du panier' 
    });
  }
};

module.exports = {
  addToCart,
  getCart,
  removeFromCart,
};
const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, quantity } = req.body;

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }

    const product = await Product.findById(productId);
    if (!product || !product.isAvailable || product.stock < quantity) {
      return res.status(400).json({ 
        success: false, 
        message: 'Produit non disponible ou stock insuffisant' 
      });
    }

    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

    if (itemIndex > -1) {
      // Mettre à jour la quantité
      cart.items[itemIndex].quantity += quantity;
    } else {
      // Ajouter un nouvel article
      cart.items.push({ product: productId, quantity, price: product.price });
    }

    await cart.save();
    res.status(200).json({ success: true, message: 'Produit ajouté au panier', cart });
  } catch (error) {
    console.error('Erreur lors de l\'ajout au panier:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de l\'ajout au panier' });
  }
};

// Obtenir le panier de l'utilisateur
const getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const cart = await Cart.findOne({ user: userId }).populate('items.product', 'name price images unit');

    if (!cart) {
      return res.status(200).json({ 
        success: true, 
        cart: { user: userId, items: [] } 
      });
    }

    res.status(200).json({ success: true, cart });
  } catch (error) {
    console.error('Erreur lors de la récupération du panier:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de la récupération du panier' });
  }
};

// Supprimer un produit du panier
const removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.body;

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ 
        success: false, 
        message: 'Panier non trouvé' 
      });
    }

    cart.items = cart.items.filter(item => item.product.toString() !== productId);

    await cart.save();
    res.status(200).json({ 
      success: true, 
      message: 'Produit supprimé du panier', 
      cart 
    });
  } catch (error) {
    console.error('Erreur lors de la suppression du panier:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur lors de la suppression du panier' 
    });
  }
};

module.exports = {
  addToCart,
  getCart,
  removeFromCart,
};





