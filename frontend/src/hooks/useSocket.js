import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import io from 'socket.io-client';

const useSocket = () => {
  const socketRef = useRef(null);
  const { user, isAuthenticated } = useSelector(state => state.auth);

  useEffect(() => {
    if (isAuthenticated && user) {
      // Connexion Socket.io
      socketRef.current = io('http://localhost:5000');

      // Authentification
      socketRef.current.emit('authenticate', {
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role
      });

      socketRef.current.on('connect', () => {
        console.log('✅ Socket.io connecté pour', user.email);
      });
      
      socketRef.current.on('connect_error', (error) => {
        console.log('❌ Erreur Socket.io:', error.message);
      });

      return () => {
        if (socketRef.current) {
          socketRef.current.disconnect();
          console.log('🔌 Déconnecté de Socket.io');
        }
      };
    }
  }, [isAuthenticated, user]);

  const sendMessage = (chatId, message, receiverEmail) => {
    if (socketRef.current) {
      socketRef.current.emit('sendMessage', {
        chatId,
        message,
        receiverEmail
      });
    }
  };

  const sendOrderNotification = (order, sellerEmail) => {
    if (socketRef.current) {
      socketRef.current.emit('newOrder', {
        order,
        sellerEmail
      });
      console.log('📦 Notification envoyée via Socket.io à', sellerEmail);
    }
  };

  const onNewMessage = (callback) => {
    if (socketRef.current) {
      socketRef.current.on('newMessage', callback);
    }
  };

  const onOrderNotification = (callback) => {
    if (socketRef.current) {
      socketRef.current.on('orderNotification', callback);
    }
  };

  const offNewMessage = () => {
    if (socketRef.current) {
      socketRef.current.off('newMessage');
    }
  };

  const offOrderNotification = () => {
    if (socketRef.current) {
      socketRef.current.off('orderNotification');
    }
  };

  return {
    socket: socketRef.current,
    sendMessage,
    sendOrderNotification,
    onNewMessage,
    onOrderNotification,
    offNewMessage,
    offOrderNotification
  };
};

export default useSocket;