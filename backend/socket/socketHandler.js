const socketIo = require('socket.io');

let io;
const connectedUsers = new Map();

const initializeSocket = (server) => {
  io = socketIo(server, {
    cors: {
      origin: 'http://localhost:3000',
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket) => {
    console.log('🔌 Utilisateur connecté:', socket.id);

    socket.on('authenticate', (userData) => {
      if (userData && userData.email) {
        connectedUsers.set(userData.email, {
          socketId: socket.id,
          user: userData,
        });
        socket.join(userData.email);
        console.log('✅ Authentifié:', userData.email);
      }
    });

    socket.on('sendMessage', (messageData) => {
      const { chatId, message, receiverEmail } = messageData;

      socket.to(receiverEmail).emit('newMessage', {
        chatId,
        message,
      });

      socket.emit('messageDelivered', {
        messageId: message.id,
      });
    });

    // Notification de nouvelle commande
    socket.on('newOrder', (orderData) => {
      const { order, sellerEmail } = orderData;

      console.log('📦 Nouvelle commande pour:', sellerEmail);

      // Envoyer notification au vendeur
      socket.to(sellerEmail).emit('orderNotification', {
        type: 'new_order',
        order,
        message: `Nouvelle commande de ${order.buyerName} pour ${order.productName}`,
      });
    });

    // Notification de statut de commande
    socket.on('orderStatusUpdate', (statusData) => {
      const { order, buyerEmail, newStatus } = statusData;

      socket.to(buyerEmail).emit('orderStatusNotification', {
        type: 'status_update',
        order,
        newStatus,
        message: `Votre commande ${order.productName} est maintenant ${newStatus}`,
      });
    });

    socket.on('disconnect', () => {
      console.log('🔌 Déconnecté:', socket.id);
      for (const [email, userData] of connectedUsers.entries()) {
        if (userData.socketId === socket.id) {
          connectedUsers.delete(email);
          break;
        }
      }
    });
  });

  return io;
};

module.exports = { initializeSocket };
