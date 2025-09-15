const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();

// CORS ultra-permissif
app.use(cors({ origin: '*' }));
app.use(express.json());

// Connexion MongoDB simple
mongoose.connect('mongodb://localhost:27017/africa-export')
  .then(() => console.log('✅ MongoDB connecté'))
  .catch((err) => console.log('❌ MongoDB erreur:', err));

// Schéma utilisateur simple
const UserSchema = new mongoose.Schema({
  email: String,
  password: String,
  firstName: String,
  lastName: String,
  role: { type: String, default: 'user' },
});

UserSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

const User = mongoose.model('User', UserSchema);

// Route de test
app.get('/api/health', (req, res) => {
  res.json({ message: 'Backend minimal fonctionne !', timestamp: new Date() });
});

// Route de connexion
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Tentative de connexion:', email);

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    const isValid = await user.comparePassword(password);
    if (!isValid) {
      return res.status(401).json({
        success: false,
        message: 'Mot de passe incorrect',
      });
    }

    const token = jwt.sign({ userId: user._id }, 'secret-key', { expiresIn: '7d' });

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
        },
        token,
      },
    });
  } catch (error) {
    console.error('Erreur login:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
    });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur minimal démarré sur le port ${PORT}`);
  console.log(`Test: http://localhost:${PORT}/api/health`);
});
