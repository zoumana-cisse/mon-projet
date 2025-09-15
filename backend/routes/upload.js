const express = require('express');

const router = express.Router();
const multer = require('multer');
const { auth } = require('../middleware/auth');

// Configuration multer pour les images
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Seules les images sont autorisées'), false);
    }
  },
});

// Route d'upload d'image
router.post('/image', auth, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Aucune image fournie',
      });
    }

    // Pour l'instant, retourner une URL placeholder
    // En production, uploader vers Cloudinary
    const imageUrl = '/images/product-placeholder.svg';

    res.json({
      success: true,
      url: imageUrl,
      message: 'Image uploadée avec succès',
    });
  } catch (error) {
    console.error('Erreur upload image:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'upload de l\'image',
    });
  }
});

module.exports = router;
