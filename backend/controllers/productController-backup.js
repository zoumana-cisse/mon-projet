const { validationResult } = require('express-validator');
const Product = require('../models/Product');

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Récupérer tous les produits
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Numéro de page
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Nombre d'éléments par page
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filtrer par catégorie
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Recherche par nom ou description
 *       - in: query
 *         name: minPrice
 *         schema:
 *           type: number
 *         description: Prix minimum
 *       - in: query
 *         name: maxPrice
 *         schema:
 *           type: number
 *         description: Prix maximum
 *       - in: query
 *         name: origin
 *         schema:
 *           type: string
 *         description: Filtrer par origine
 *     responses:
 *       200:
 *         description: Liste des produits
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Product'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                     limit:
 *                       type: integer
 *                     total:
 *                       type: integer
 *                     pages:
 *                       type: integer
 */
const getAllProducts = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      search,
      minPrice,
      maxPrice,
      origin,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query;

    // Construire le filtre
    const filter = { 
      status: { $in: ['active', 'approved'] },
      isAvailable: true
    };

    if (category) {
      filter.category = category;
    }

    if (search) {
      filter.$text = { $search: search };
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (origin) {
      filter.origin = { $regex: origin, $options: 'i' };
    }

    // Construire le tri
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Pagination
    const skip = (page - 1) * limit;

    const products = await Product.find(filter)
      .populate('seller', 'firstName lastName company')
      .sort(sort)
      .skip(skip)
      .limit(Number(limit));

    const total = await Product.countDocuments(filter);
    const pages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages,
      },
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des produits:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des produits',
    });
  }
};

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Récupérer un produit par ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du produit
 *     responses:
 *       200:
 *         description: Détails du produit
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Produit non trouvé
 */
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('seller', 'firstName lastName company phone email')
      .populate('reviews.user', 'firstName lastName avatar');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé',
      });
    }

    // Incrémenter le nombre de vues
    product.views += 1;
    await product.save();

    res.json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du produit',
    });
  }
};

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Créer un nouveau produit
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *               - price
 *               - category
 *               - origin
 *               - stock
 *               - unit
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               originalPrice:
 *                 type: number
 *               category:
 *                 type: string
 *               subcategory:
 *                 type: string
 *               origin:
 *                 type: string
 *               stock:
 *                 type: number
 *               unit:
 *                 type: string
 *               minOrder:
 *                 type: number
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *               specifications:
 *                 type: object
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Produit créé avec succès
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Non autorisé
 */
const createProduct = async (req, res) => {
  try {
    console.log('🔍 Données reçues pour création produit:', req.body);
    console.log('🔍 Utilisateur:', req.user);
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('❌ Erreurs de validation:', errors.array());
      return res.status(400).json({
        success: false,
        message: 'Données invalides',
        errors: errors.array(),
      });
    }

    // Vérifier que l'utilisateur est un vendeur ou admin
    if (!req.user.role || (req.user.role !== 'seller' && req.user.role !== 'admin')) {
      return res.status(403).json({
        success: false,
        message: `Seuls les vendeurs peuvent créer des produits. Votre rôle actuel: ${req.user.role || 'non défini'}`, 
      });
    }

    const productData = {
      ...req.body,
      seller: req.user.id,
      status: 'active', // Approuver automatiquement les produits
      // Assurer des valeurs par défaut
      images: req.body.images && req.body.images.length > 0
        ? req.body.images
        : ['/images/product-placeholder.svg'],
      isAvailable: req.body.isAvailable !== false,
      isFeatured: req.body.isFeatured === true,
    };

    const product = new Product(productData);
    await product.save();

    const populatedProduct = await Product.findById(product._id)
      .populate('seller', 'firstName lastName company');

    res.status(201).json({
      success: true,
      message: 'Produit créé avec succès',
      data: populatedProduct,
    });
  } catch (error) {
    console.error('Erreur lors de la création du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création du produit',
    });
  }
};

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: Mettre à jour un produit
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du produit
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       200:
 *         description: Produit mis à jour avec succès
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Non autorisé
 *       404:
 *         description: Produit non trouvé
 */
const updateProduct = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé',
      });
    }

    // Vérifier que l'utilisateur est le propriétaire ou un admin
    if (product.seller.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'êtes pas autorisé à modifier ce produit',
      });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    ).populate('seller', 'firstName lastName company');

    res.json({
      success: true,
      message: 'Produit mis à jour avec succès',
      data: updatedProduct,
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du produit',
    });
  }
};

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Supprimer un produit
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du produit
 *     responses:
 *       200:
 *         description: Produit supprimé avec succès
 *       401:
 *         description: Non autorisé
 *       404:
 *         description: Produit non trouvé
 */
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé',
      });
    }

    // Vérifier que l'utilisateur est le propriétaire ou un admin
    if (product.seller.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'êtes pas autorisé à supprimer ce produit',
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Produit supprimé avec succès',
    });
  } catch (error) {
    console.error('Erreur lors de la suppression du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression du produit',
    });
  }
};

/**
 * @swagger
 * /api/products/{id}/reviews:
 *   post:
 *     summary: Ajouter un avis à un produit
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du produit
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - rating
 *             properties:
 *               rating:
 *                 type: number
 *                 minimum: 1
 *                 maximum: 5
 *               comment:
 *                 type: string
 *     responses:
 *       200:
 *         description: Avis ajouté avec succès
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Non autorisé
 *       404:
 *         description: Produit non trouvé
 */
const addReview = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé',
      });
    }

    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user.id.toString(),
    );

    if (alreadyReviewed) {
      return res.status(400).json({
        success: false,
        message: 'Vous avez déjà commenté ce produit',
      });
    }

    const review = {
      name: `${req.user.firstName} ${req.user.lastName}`,
      rating: Number(rating),
      comment,
      user: req.user.id,
    };

    product.reviews.push(review);

    product.numReviews = product.reviews.length;

    product.rating = product.reviews.reduce((acc, item) => item.rating + acc, 0)
      / product.reviews.length;

    await product.save();

    res.status(201).json({
      success: true,
      message: 'Avis ajouté avec succès',
    });
  } catch (error) {
    console.error('Erreur lors de l\'ajout de l\'avis:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'ajout de l\'avis',
    });
  }
};

/**
 * @swagger
 * /api/products/featured:
 *   get:
 *     summary: Récupérer les produits mis en avant
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Liste des produits mis en avant
 */
const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({
      featured: true,
      status: 'active',
    })
      .populate('seller', 'firstName lastName company')
      .sort({ createdAt: -1 })
      .limit(8);

    res.json({
      success: true,
      data: products,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des produits mis en avant:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des produits mis en avant',
    });
  }
};

/**
 * @swagger
 * /api/products/categories:
 *   get:
 *     summary: Récupérer les catégories disponibles
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Liste des catégories
 */
const getCategories = async (req, res) => {
  try {
    const categories = await Product.distinct('category');

    const categoryData = categories.map((category) => ({
      name: category,
      label: getCategoryLabel(category),
      count: 0, // Sera mis à jour avec le nombre de produits
    }));

    // Compter les produits par catégorie
    for (const category of categoryData) {
      category.count = await Product.countDocuments({
        category: category.name,
        status: 'active',
      });
    }

    res.json({
      success: true,
      data: categoryData,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des catégories:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des catégories',
    });
  }
};

// Fonction utilitaire pour obtenir le label d'une catégorie
const getCategoryLabel = (category) => {
  const labels = {
    cereals: 'Céréales',
    legumes: 'Légumes',
    fruits: 'Fruits',
    spices: 'Épices',
    other: 'Autres',
  };
  return labels[category] || category;
};

/**
 * @swagger
 * /api/products/seller/{sellerId}:
 *   get:
 *     summary: Récupérer les produits d\'un vendeur
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: sellerId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du vendeur
 *     responses:
 *       200:
 *         description: Liste des produits du vendeur
 */
const getProductsBySeller = async (req, res) => {
  try {
    const { page = 1, limit = 12 } = req.query;
    const skip = (page - 1) * limit;

    const products = await Product.find({
      seller: req.params.sellerId,
      status: 'active',
    })
      .populate('seller', 'firstName lastName company')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Product.countDocuments({
      seller: req.params.sellerId,
      status: 'active',
    });
    const pages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages,
      },
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des produits du vendeur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des produits du vendeur',
    });
  }
};

/**
 * @swagger
 * /api/products/seller:
 *   get:
 *     summary: Récupérer les produits du vendeur connecté
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des produits du vendeur
 */
const getSellerProducts = async (req, res) => {
  try {
    const { page = 1, limit = 12 } = req.query;
    const skip = (page - 1) * limit;

    const userId = req.user.id || req.user.userId;
    console.log('Fetching products for seller ID:', userId); // Added log

    const products = await Product.find({
      seller: userId,
    })
      .populate('seller', 'firstName lastName company')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    console.log('Found products:', products.length); // Added log

    const total = await Product.countDocuments({
      seller: userId,
    });
    const pages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages,
      },
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des produits du vendeur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des produits du vendeur',
    });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
  getFeaturedProducts,
  getCategories,
  getProductsBySeller,
  getSellerProducts,
};
 * @swagger
 * /api/products:
 *   get:
 *     summary: Récupérer tous les produits
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Numéro de page
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Nombre d'éléments par page
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filtrer par catégorie
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Recherche par nom ou description
 *       - in: query
 *         name: minPrice
 *         schema:
 *           type: number
 *         description: Prix minimum
 *       - in: query
 *         name: maxPrice
 *         schema:
 *           type: number
 *         description: Prix maximum
 *       - in: query
 *         name: origin
 *         schema:
 *           type: string
 *         description: Filtrer par origine
 *     responses:
 *       200:
 *         description: Liste des produits
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Product'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                     limit:
 *                       type: integer
 *                     total:
 *                       type: integer
 *                     pages:
 *                       type: integer
 */
const getAllProducts = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      search,
      minPrice,
      maxPrice,
      origin,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query;

    // Construire le filtre
    const filter = { status: 'active' };

    if (category) {
      filter.category = category;
    }

    if (search) {
      filter.$text = { $search: search };
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (origin) {
      filter.origin = { $regex: origin, $options: 'i' };
    }

    // Construire le tri
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Pagination
    const skip = (page - 1) * limit;

    const products = await Product.find(filter)
      .populate('seller', 'firstName lastName company')
      .sort(sort)
      .skip(skip)
      .limit(Number(limit));

    const total = await Product.countDocuments(filter);
    const pages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages,
      },
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des produits:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des produits',
    });
  }
};

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Récupérer un produit par ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du produit
 *     responses:
 *       200:
 *         description: Détails du produit
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Produit non trouvé
 */
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('seller', 'firstName lastName company phone email')
      .populate('reviews.user', 'firstName lastName avatar');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé',
      });
    }

    // Incrémenter le nombre de vues
    product.views += 1;
    await product.save();

    res.json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du produit',
    });
  }
};

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Créer un nouveau produit
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *               - price
 *               - category
 *               - origin
 *               - stock
 *               - unit
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               originalPrice:
 *                 type: number
 *               category:
 *                 type: string
 *               subcategory:
 *                 type: string
 *               origin:
 *                 type: string
 *               stock:
 *                 type: number
 *               unit:
 *                 type: string
 *               minOrder:
 *                 type: number
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *               specifications:
 *                 type: object
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Produit créé avec succès
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Non autorisé
 */
const createProduct = async (req, res) => {
  try {
    console.log('🔍 Données reçues pour création produit:', req.body);
    console.log('🔍 Utilisateur:', req.user);
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('❌ Erreurs de validation:', errors.array());
      return res.status(400).json({
        success: false,
        message: 'Données invalides',
        errors: errors.array(),
      });
    }

    // Vérifier que l'utilisateur est un vendeur ou admin
    if (!req.user.role || (req.user.role !== 'seller' && req.user.role !== 'admin')) {
      return res.status(403).json({
        success: false,
        message: `Seuls les vendeurs peuvent créer des produits. Votre rôle actuel: ${req.user.role || 'non défini'}`, 
      });
    }

    const productData = {
      ...req.body,
      seller: req.user.id,
      // Assurer des valeurs par défaut
      images: req.body.images && req.body.images.length > 0
        ? req.body.images
        : ['/images/product-placeholder.svg'],
      isAvailable: req.body.isAvailable !== false,
      isFeatured: req.body.isFeatured === true,
    };

    const product = new Product(productData);
    await product.save();

    const populatedProduct = await Product.findById(product._id)
      .populate('seller', 'firstName lastName company');

    res.status(201).json({
      success: true,
      message: 'Produit créé avec succès',
      data: populatedProduct,
    });
  } catch (error) {
    console.error('Erreur lors de la création du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création du produit',
    });
  }
};

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: Mettre à jour un produit
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du produit
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       200:
 *         description: Produit mis à jour avec succès
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Non autorisé
 *       404:
 *         description: Produit non trouvé
 */
const updateProduct = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé',
      });
    }

    // Vérifier que l'utilisateur est le propriétaire ou un admin
    if (product.seller.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'êtes pas autorisé à modifier ce produit',
      });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    ).populate('seller', 'firstName lastName company');

    res.json({
      success: true,
      message: 'Produit mis à jour avec succès',
      data: updatedProduct,
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du produit',
    });
  }
};

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Supprimer un produit
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du produit
 *     responses:
 *       200:
 *         description: Produit supprimé avec succès
 *       401:
 *         description: Non autorisé
 *       404:
 *         description: Produit non trouvé
 */
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé',
      });
    }

    // Vérifier que l'utilisateur est le propriétaire ou un admin
    if (product.seller.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'êtes pas autorisé à supprimer ce produit',
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Produit supprimé avec succès',
    });
  } catch (error) {
    console.error('Erreur lors de la suppression du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression du produit',
    });
  }
};

/**
 * @swagger
 * /api/products/{id}/reviews:
 *   post:
 *     summary: Ajouter un avis à un produit
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du produit
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - rating
 *             properties:
 *               rating:
 *                 type: number
 *                 minimum: 1
 *                 maximum: 5
 *               comment:
 *                 type: string
 *     responses:
 *       200:
 *         description: Avis ajouté avec succès
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Non autorisé
 *       404:
 *         description: Produit non trouvé
 */
const addReview = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé',
      });
    }

    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user.id.toString(),
    );

    if (alreadyReviewed) {
      return res.status(400).json({
        success: false,
        message: 'Vous avez déjà commenté ce produit',
      });
    }

    const review = {
      name: `${req.user.firstName} ${req.user.lastName}`,
      rating: Number(rating),
      comment,
      user: req.user.id,
    };

    product.reviews.push(review);

    product.numReviews = product.reviews.length;

    product.rating = product.reviews.reduce((acc, item) => item.rating + acc, 0)
      / product.reviews.length;

    await product.save();

    res.status(201).json({
      success: true,
      message: 'Avis ajouté avec succès',
    });
  } catch (error) {
    console.error('Erreur lors de l\'ajout de l\'avis:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'ajout de l\'avis',
    });
  }
};

/**
 * @swagger
 * /api/products/featured:
 *   get:
 *     summary: Récupérer les produits mis en avant
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Liste des produits mis en avant
 */
const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({
      featured: true,
      status: 'active',
    })
      .populate('seller', 'firstName lastName company')
      .sort({ createdAt: -1 })
      .limit(8);

    res.json({
      success: true,
      data: products,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des produits mis en avant:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des produits mis en avant',
    });
  }
};

/**
 * @swagger
 * /api/products/categories:
 *   get:
 *     summary: Récupérer les catégories disponibles
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Liste des catégories
 */
const getCategories = async (req, res) => {
  try {
    const categories = await Product.distinct('category');

    const categoryData = categories.map((category) => ({
      name: category,
      label: getCategoryLabel(category),
      count: 0, // Sera mis à jour avec le nombre de produits
    }));

    // Compter les produits par catégorie
    for (const category of categoryData) {
      category.count = await Product.countDocuments({
        category: category.name,
        status: 'active',
      });
    }

    res.json({
      success: true,
      data: categoryData,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des catégories:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des catégories',
    });
  }
};

// Fonction utilitaire pour obtenir le label d'une catégorie
const getCategoryLabel = (category) => {
  const labels = {
    cereals: 'Céréales',
    legumes: 'Légumes',
    fruits: 'Fruits',
    spices: 'Épices',
    other: 'Autres',
  };
  return labels[category] || category;
};

/**
 * @swagger
 * /api/products/seller/{sellerId}:
 *   get:
 *     summary: Récupérer les produits d\'un vendeur
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: sellerId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du vendeur
 *     responses:
 *       200:
 *         description: Liste des produits du vendeur
 */
const getProductsBySeller = async (req, res) => {
  try {
    const { page = 1, limit = 12 } = req.query;
    const skip = (page - 1) * limit;

    const products = await Product.find({
      seller: req.params.sellerId,
      status: 'active',
    })
      .populate('seller', 'firstName lastName company')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Product.countDocuments({
      seller: req.params.sellerId,
      status: 'active',
    });
    const pages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages,
      },
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des produits du vendeur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des produits du vendeur',
    });
  }
};

/**
 * @swagger
 * /api/products/seller:
 *   get:
 *     summary: Récupérer les produits du vendeur connecté
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des produits du vendeur
 */
const getSellerProducts = async (req, res) => {
  try {
    const { page = 1, limit = 12 } = req.query;
    const skip = (page - 1) * limit;

    const userId = req.user.id || req.user.userId;
    console.log('Fetching products for seller ID:', userId); // Added log

    const products = await Product.find({
      seller: userId,
    })
      .populate('seller', 'firstName lastName company')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    console.log('Found products:', products.length); // Added log

    const total = await Product.countDocuments({
      seller: userId,
    });
    const pages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages,
      },
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des produits du vendeur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des produits du vendeur',
    });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
  getFeaturedProducts,
  getCategories,
  getProductsBySeller,
  getSellerProducts,
};
