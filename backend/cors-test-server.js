const express = require('express');
const cors = require('cors');

const app = express();

// CORS ultra-permissif
app.use(cors({
  origin: '*',
  methods: '*',
  allowedHeaders: '*',
}));

app.use(express.json());

// Route de test
app.get('/api/health', (req, res) => {
  res.json({ message: 'CORS Test Server OK', timestamp: new Date() });
});

// Route de connexion de test
app.post('/api/auth/login', (req, res) => {
  console.log('Requête reçue:', req.body);
  res.json({
    success: true,
    message: 'Test de connexion réussi',
    data: {
      user: { email: req.body.email, role: 'user' },
      token: 'test-token-123',
    },
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur CORS test sur le port ${PORT}`);
});
