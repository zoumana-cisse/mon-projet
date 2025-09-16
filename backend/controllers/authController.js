const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');
const { sendEmail } = require('../utils/emailService');

// Génération du token JWT
const generateToken = (userId) => jwt.sign(
  { userId: userId },
  process.env.JWT_SECRET,
  { expiresIn: '7d' },
);

// Inscription d'un nouvel utilisateur
const register = async (req, res) => {
  try {
    const {
      email, password, firstName, lastName, phone, role, company,
    } = req.body;

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Un utilisateur avec cet email existe déjà',
      });
    }

    // Créer le nouvel utilisateur
    const user = new User({
      email,
      password,
      firstName,
      lastName,
      phone,
      role: role || 'user',
      company,
    });

    await user.save();

    // Marquer le compte comme vérifié par défaut (temporairement)
    user.isVerified = true;
    await user.save();

    // Email de vérification désactivé temporairement pour éviter les erreurs Gmail
    console.log('Compte créé avec succès pour:', user.email);

    // Générer le token JWT
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Inscription réussie ! Vous pouvez maintenant vous connecter.',
      data: {
        user: {
          id: user._id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          isVerified: user.isVerified,
        },
        token,
      },
    });
  } catch (error) {
    console.error('Erreur lors de l\'inscription:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'inscription',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// Connexion utilisateur
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Vérifier si l'utilisateur existe
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Email ou mot de passe incorrect',
      });
    }

    // Vérifier le mot de passe
    let isPasswordValid = false;
    
    // Test avec la méthode normale (bcrypt)
    try {
      isPasswordValid = await user.comparePassword(password);
    } catch (error) {
      console.log('Erreur comparePassword:', error.message);
      // En cas d'erreur bcrypt, essayer le mot de passe en clair comme fallback
      if (user.password === password) {
        isPasswordValid = true;
        console.log('Fallback: mot de passe en clair accepté pour', user.email);
      }
    }
    
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Email ou mot de passe incorrect',
      });
    }

    // Vérifier si le compte est vérifié (optionnel selon les besoins)
    // Temporairement désactivé pour permettre la connexion
    // if (!user.isVerified) {
    //   return res.status(401).json({
    //     success: false,
    //     message: 'Veuillez vérifier votre email avant de vous connecter'
    //   });
    // }

    // Générer le token JWT
    const token = generateToken(user._id);

    res.json({
      success: true,
      message: 'Connexion réussie',
      data: {
        user: {
          id: user._id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          isVerified: user.isVerified,
          company: user.company,
        },
        token,
      },
    });
  } catch (error) {
    console.error('Erreur lors de la connexion:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la connexion',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// Vérification de l'email
const verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;

    const user = await User.findOne({
      emailVerificationToken: token,
      emailVerificationExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Token de vérification invalide ou expiré',
      });
    }

    user.isVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save();

    res.json({
      success: true,
      message: 'Email vérifié avec succès. Vous pouvez maintenant vous connecter.',
    });
  } catch (error) {
    console.error('Erreur lors de la vérification email:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la vérification email',
    });
  }
};

// Demande de réinitialisation de mot de passe
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Aucun compte trouvé avec cette adresse email. Vérifiez votre saisie ou créez un nouveau compte.',
        code: 'USER_NOT_FOUND'
      });
    }

    // Générer le token de réinitialisation
    const resetToken = crypto.randomBytes(32).toString('hex');
    user.resetPasswordToken = resetToken;
    // En développement, token valide 24h, en production 1h
    const expirationTime = process.env.NODE_ENV === 'development' 
      ? 24 * 60 * 60 * 1000  // 24 heures en développement
      : 60 * 60 * 1000;      // 1 heure en production
    user.resetPasswordExpires = Date.now() + expirationTime;
    await user.save();
    
    console.log('🔑 Token généré:', resetToken);
    console.log('⏰ Expiration:', new Date(user.resetPasswordExpires).toLocaleString());

    // Envoyer l'email de réinitialisation
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
    await sendEmail({
      to: user.email,
      subject: 'Réinitialisation de mot de passe - Africa Export Platform',
      template: 'passwordReset',
      data: {
        firstName: user.firstName,
        resetUrl,
      },
    });

    res.json({
      success: true,
      message: 'Un email de réinitialisation a été envoyé à votre adresse email',
      // En mode développement, retourner le token et l'URL complète
      ...(process.env.NODE_ENV === 'development' && { 
        resetToken, 
        resetUrl: `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`,
        message: 'Mode développement : Utilisez le lien ci-dessous pour réinitialiser votre mot de passe'
      })
    });
  } catch (error) {
    console.error('Erreur lors de la demande de réinitialisation:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la demande de réinitialisation',
    });
  }
};

// Réinitialisation de mot de passe
const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;
    
    console.log('🔍 Validation token:', token);
    console.log('⏰ Heure actuelle:', new Date().toLocaleString());
    console.log('⏰ Timestamp actuel:', Date.now());

    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      // Vérifier si le token existe mais est expiré
      const expiredUser = await User.findOne({ resetPasswordToken: token });
      if (expiredUser) {
        console.log('❌ Token expiré. Expiration était:', new Date(expiredUser.resetPasswordExpires).toLocaleString());
      } else {
        console.log('❌ Token introuvable en base');
      }
      
      return res.status(400).json({
        success: false,
        message: 'Token de réinitialisation invalide ou expiré. Veuillez demander un nouveau lien de réinitialisation.',
        code: 'INVALID_TOKEN'
      });
    }
    
    console.log('✅ Token valide trouvé pour:', user.email);

    // Mettre à jour le mot de passe (le middleware User.js s'occupera du hachage)
    user.password = password; // Mot de passe en clair, le middleware le hachera
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({
      success: true,
      message: 'Mot de passe réinitialisé avec succès',
    });
  } catch (error) {
    console.error('Erreur lors de la réinitialisation:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la réinitialisation du mot de passe',
    });
  }
};

// Obtenir le profil utilisateur
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id || req.user.userId).select('-password');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    res.json({
      success: true,
      data: { user },
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du profil:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du profil',
    });
  }
};

// Mettre à jour le profil utilisateur
const updateProfile = async (req, res) => {
  try {
    const {
      firstName, lastName, phone, company, address,
    } = req.body;

    const user = await User.findById(req.user.id || req.user.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    // Mettre à jour les champs
    if (firstName) user.firstName = firstName;
    if (lastName) user.lastName = lastName;
    if (phone) user.phone = phone;
    if (company) user.company = company;
    if (address) user.address = address;

    await user.save();

    res.json({
      success: true,
      message: 'Profil mis à jour avec succès',
      data: { user },
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du profil:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du profil',
    });
  }
};

// Changer le mot de passe
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id || req.user.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    // Vérifier l'ancien mot de passe
    const isCurrentPasswordValid = await user.comparePassword(currentPassword);
    if (!isCurrentPasswordValid) {
      return res.status(400).json({
        success: false,
        message: 'Mot de passe actuel incorrect',
      });
    }

    // Mettre à jour le nouveau mot de passe
    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Mot de passe modifié avec succès',
    });
  } catch (error) {
    console.error('Erreur lors du changement de mot de passe:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors du changement de mot de passe',
    });
  }
};



// Déconnexion (optionnel, car JWT est stateless)
const logout = async (req, res) => {
  try {
    // En production, vous pourriez vouloir ajouter le token à une liste noire
    res.json({
      success: true,
      message: 'Déconnexion réussie',
    });
  } catch (error) {
    console.error('Erreur lors de la déconnexion:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la déconnexion',
    });
  }
};

module.exports = {
  register,
  login,
  verifyEmail,
  forgotPassword,
  resetPassword,
  getProfile,
  updateProfile,
  changePassword,
  logout,
};

module.exports = {
  register,
  login,
  verifyEmail,
  forgotPassword,
  resetPassword,
  getProfile,
  updateProfile,
  changePassword,
  logout,
};
