import { io } from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
    this.isConnected = false;
  }

  connect(token) {
    if (!this.socket) {
      this.socket = io(process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000', {
        auth: {
          token
        }
      });

      this.socket.on('connect', () => {
        this.isConnected = true;
        console.log('Socket connecté');
      });

      this.socket.on('disconnect', () => {
        this.isConnected = false;
        console.log('Socket déconnecté');
      });
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  emit(event, data) {
    if (this.socket && this.isConnected) {
      this.socket.emit(event, data);
    }
  }

  on(event, callback) {
    if (this.socket) {
      this.socket.on(event, callback);
    }
  }

  off(event, callback) {
    if (this.socket) {
      this.socket.off(event, callback);
    }
  }

  // Messages
  joinConversation(conversationId) {
    this.emit('join_conversation', conversationId);
  }

  leaveConversation(conversationId) {
    this.emit('leave_conversation', conversationId);
  }

  sendMessage(messageData) {
    this.emit('send_message', messageData);
  }

  onNewMessage(callback) {
    this.on('new_message', callback);
  }

  onMessageRead(callback) {
    this.on('message_read', callback);
  }
}

const socketService = new SocketService();
export default socketService;