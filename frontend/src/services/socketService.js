import { io } from 'socket.io-client';
import { toast } from 'react-hot-toast';

class SocketService {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
  }

  connect(token) {
    if (this.socket?.connected) return;

    const serverUrl = process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000';
    
    this.socket = io(serverUrl, {
      auth: { token },
      transports: ['websocket', 'polling']
    });

    this.socket.on('connect', () => {
      console.log('Socket connecté');
    });

    this.socket.on('disconnect', () => {
      console.log('Socket déconnecté');
    });

    this.socket.on('new_message', (data) => {
      toast.info(`Nouveau message reçu`);
      this.emit('new_message', data);
    });

    this.socket.on('order_notification', (data) => {
      toast.success(`Nouvelle commande reçue !`);
      this.emit('new_order', data);
    });

    this.socket.on('notification', (notification) => {
      toast.info(notification.title);
      this.emit('notification', notification);
    });

    this.socket.on('newOrder', (data) => {
      toast.success(`Nouvelle commande payée !`);
      this.emit('new_order', data);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  sendMessage(recipientId, message, productId) {
    if (this.socket?.connected) {
      this.socket.emit('send_message', {
        recipientId,
        message,
        productId
      });
    }
  }

  notifyNewOrder(sellerId, orderData) {
    if (this.socket?.connected) {
      this.socket.emit('new_order', {
        sellerId,
        orderData
      });
    }
  }

  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  off(event, callback) {
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  emit(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => callback(data));
    }
  }
}

const socketService = new SocketService();
export default socketService;