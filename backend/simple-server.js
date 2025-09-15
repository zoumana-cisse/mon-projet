const express = require('express');
const cors = require('cors');

const app = express();

// CORS très permissif
app.use(cors({
  origin: '*',
  methods: '*',
  allowedHeaders: '*',
}));

app.use(express.json());

// Route de test
app.get('/api/health', (req, res) => {
  res.json({ message: 'Backend fonctionne !' });
});

// Route de connexion simple
app.post('/api/auth/login', (req, res) => {
  res.json({
    success: true,
    message: 'Test de connexion',
    data: {
      user: { email: 'test@test.com', role: 'user' },
      token: 'test-token',
    },
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur de test démarré sur le port ${PORT}`);
  console.log(`Test: http://localhost:${PORT}/api/health`);
});
