const Review = require('../models/Review');
const Product = require('../models/Product');
const Order = require('../models/Order');

/**
 * Créer un avis sur un produit
 */
const createReview = async (req, res) => {
  try {
    const { orderId, rating, title, comment, images } = req.body;
    const userId = req.user.id;

    // Vérifier que la commande existe et appartient à l'utilisateur
    const order = await Order.findOne({ _id: orderId, user: userId })
      .populate('items.product');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Commande non trouvée'
      });
    }

    // Vérifier que la commande est livrée
    if (order.status !== 'delivered') {
      return res.status(400).json({
        success: false,
        message: 'Vous ne pouvez évaluer que les commandes livrées'
      });
    }

    // Créer les avis pour chaque produit de la commande
    const reviews = [];
    
    for (const item of order.items) {
      // Vérifier qu'il n'y a pas déjà un avis pour ce produit dans cette commande
      const existingReview = await Review.findOne({
        order: orderId,
        product: item.product._id
      });

      if (existingReview) {
        continue; // Passer au produit suivant
      }

      const review = new Review({
        product: item.product._id,
        order: orderId,
        buyer: userId,
        seller: item.product.seller,
        rating,
        title,
        comment,
        images,
        isVerifiedPurchase: true,
        status: 'pending'
      });

      await review.save();
      reviews.push(review);
    }

    res.status(201).json({
      success: true,
      message: 'Avis créé avec succès',
      data: reviews
    });

  } catch (error) {
    console.error('Erreur lors de la création de l\'avis:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création de l\'avis'
    });
  }
};

/**
 * Obtenir les avis d'un produit
 */
const getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const sortBy = req.query.sortBy || 'createdAt';
    const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

    const reviews = await Review.find({ 
      product: productId, 
      status: 'approved' 
    })
      .populate('buyer', 'firstName lastName avatar')
      .populate('sellerResponse')
      .sort({ [sortBy]: sortOrder })
      .skip(skip)
      .limit(limit);

    const total = await Review.countDocuments({ 
      product: productId, 
      status: 'approved' 
    });

    // Calculer les statistiques des avis
    const stats = await Review.aggregate([
      { $match: { product: productId, status: 'approved' } },
      {
        $group: {
          _id: null,
          averageRating: { $avg: '$rating' },
          totalReviews: { $sum: 1 },
          ratingDistribution: {
            $push: '$rating'
          }
        }
      }
    ]);

    const ratingDistribution = {
      5: 0, 4: 0, 3: 0, 2: 0, 1: 0
    };

    if (stats.length > 0 && stats[0].ratingDistribution) {
      stats[0].ratingDistribution.forEach(rating => {
        ratingDistribution[rating] = (ratingDistribution[rating] || 0) + 1;
      });
    }

    res.json({
      success: true,
      data: {
        reviews,
        stats: {
          averageRating: stats.length > 0 ? stats[0].averageRating : 0,
          totalReviews: total,
          ratingDistribution
        },
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalItems: total,
          itemsPerPage: limit
        }
      }
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des avis:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des avis'
    });
  }
};

/**
 * Marquer un avis comme utile
 */
const markReviewHelpful = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.user.id;
    const { helpful } = req.body;

    const review = await Review.findById(reviewId);
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Avis non trouvé'
      });
    }

    // Vérifier si l'utilisateur a déjà voté
    const existingVote = review.helpfulVotes.find(
      vote => vote.user.toString() === userId
    );

    if (existingVote) {
      // Mettre à jour le vote existant
      existingVote.helpful = helpful;
    } else {
      // Ajouter un nouveau vote
      review.helpfulVotes.push({ user: userId, helpful });
    }

    // Recalculer le nombre de votes utiles
    review.helpfulCount = review.helpfulVotes.filter(vote => vote.helpful).length;

    await review.save();

    res.json({
      success: true,
      message: 'Vote enregistré avec succès',
      data: {
        helpfulCount: review.helpfulCount,
        userVote: helpful
      }
    });

  } catch (error) {
    console.error('Erreur lors du vote sur l\'avis:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors du vote sur l\'avis'
    });
  }
};

/**
 * Répondre à un avis (vendeur)
 */
const replyToReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { message } = req.body;
    const userId = req.user.id;

    const review = await Review.findById(reviewId)
      .populate('seller', 'role');

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Avis non trouvé'
      });
    }

    // Vérifier que l'utilisateur est le vendeur
    if (review.seller._id.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'êtes pas autorisé à répondre à cet avis'
      });
    }

    review.sellerResponse = {
      message,
      respondedAt: new Date()
    };

    await review.save();

    res.json({
      success: true,
      message: 'Réponse ajoutée avec succès',
      data: review.sellerResponse
    });

  } catch (error) {
    console.error('Erreur lors de la réponse à l\'avis:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la réponse à l\'avis'
    });
  }
};

/**
 * Signaler un avis
 */
const flagReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { reason } = req.body;
    const userId = req.user.id;

    const review = await Review.findById(reviewId);
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Avis non trouvé'
      });
    }

    // Vérifier si l'utilisateur a déjà signalé cet avis
    const existingFlag = review.flaggedBy.find(
      flag => flag.user.toString() === userId
    );

    if (existingFlag) {
      return res.status(400).json({
        success: false,
        message: 'Vous avez déjà signalé cet avis'
      });
    }

    review.flaggedBy.push({
      user: userId,
      reason,
      flaggedAt: new Date()
    });

    // Si plus de 3 signalements, passer en statut "flagged"
    if (review.flaggedBy.length >= 3) {
      review.status = 'flagged';
    }

    await review.save();

    res.json({
      success: true,
      message: 'Avis signalé avec succès'
    });

  } catch (error) {
    console.error('Erreur lors du signalement de l\'avis:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors du signalement de l\'avis'
    });
  }
};

/**
 * Obtenir les avis d'un utilisateur
 */
const getUserReviews = async (req, res) => {
  try {
    const userId = req.user.id;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const reviews = await Review.find({ buyer: userId })
      .populate('product', 'name images')
      .populate('seller', 'firstName lastName')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Review.countDocuments({ buyer: userId });

    res.json({
      success: true,
      data: {
        reviews,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalItems: total,
          itemsPerPage: limit
        }
      }
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des avis de l\'utilisateur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des avis de l\'utilisateur'
    });
  }
};

module.exports = {
  createReview,
  getProductReviews,
  markReviewHelpful,
  replyToReview,
  flagReview,
  getUserReviews
};






