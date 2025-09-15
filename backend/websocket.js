const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const User = require('./models/User');

function initializeWebSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:3000',
      methods: ['GET', 'POST'],
    },
  });

  // Middleware d'authentification WebSocket
  io.use(async (socket, next) => {
    try {
      const { token } = socket.handshake.auth;
      if (!token) {
        return next(new Error('Token manquant'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id);

      if (!user) {
        return next(new Error('Utilisateur non trouvé'));
      }

      socket.userId = user._id.toString();
      socket.userRole = user.role;
      next();
    } catch (error) {
      next(new Error('Authentification échouée'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`Utilisateur connecté: ${socket.userId}`);

    // Rejoindre une room personnelle
    socket.join(socket.userId);

    // Écouter les nouveaux messages
    socket.on('send_message', async (data) => {
      try {
        const { recipientId, message, productId } = data;

        // Envoyer le message au destinataire
        socket.to(recipientId).emit('new_message', {
          senderId: socket.userId,
          message,
          productId,
          timestamp: new Date(),
        });

        console.log(`Message envoyé de ${socket.userId} à ${recipientId}`);
      } catch (error) {
        console.error('Erreur envoi message:', error);
      }
    });

    // Écouter les nouvelles commandes
    socket.on('new_order', async (data) => {
      try {
        const { sellerId, orderData } = data;

        // Notifier le vendeur
        socket.to(sellerId).emit('order_notification', {
          buyerId: socket.userId,
          orderData,
          timestamp: new Date(),
        });

        console.log(`Commande notifiée au vendeur ${sellerId}`);
      } catch (error) {
        console.error('Erreur notification commande:', error);
      }
    });

    socket.on('disconnect', () => {
      console.log(`Utilisateur déconnecté: ${socket.userId}`);
    });
  });

  return io;
}

module.exports = initializeWebSocket;
