import { toast } from 'react-hot-toast';

class WebSocketService {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
    this.connected = false;
  }

  connect(userId) {
    if (this.socket?.readyState === WebSocket.OPEN) return;

    try {
      const wsUrl = process.env.REACT_APP_WS_URL || 'ws://localhost:5000';
      this.socket = new WebSocket(`${wsUrl}?userId=${userId}`);

      this.socket.onopen = () => {
        console.log('WebSocket connecté');
        this.connected = true;
      };

      this.socket.onmessage = (event) => {
        try {
          if (typeof event.data !== 'string') return;
          const data = JSON.parse(event.data);
          if (!data || typeof data !== 'object') return;
          this.handleMessage(data);
        } catch (error) {
          console.error('Erreur parsing WebSocket:', error);
        }
      };

      this.socket.onclose = () => {
        console.log('WebSocket fermé');
        this.connected = false;
      };

      this.socket.onerror = (error) => {
        console.error('WebSocket non disponible, mode local activé');
        this.connected = false;
      };
    } catch (error) {
      console.error('WebSocket non disponible:', error);
      this.connected = false;
    }
  }

  handleMessage(data) {
    const { type, payload } = data;
    
    // Notifier les listeners
    if (this.listeners.has(type)) {
      this.listeners.get(type).forEach(callback => callback(payload));
    }

    // Afficher toast pour certains types
    if (type === 'new_order') {
      toast.success(`Nouvelle commande reçue de ${payload.customerName}`);
    } else if (type === 'new_message') {
      toast.info(`Nouveau message de ${payload.senderName}`);
    }
  }

  subscribe(eventType, callback) {
    if (!this.listeners.has(eventType)) {
      this.listeners.set(eventType, []);
    }
    this.listeners.get(eventType).push(callback);
  }

  unsubscribe(eventType, callback) {
    if (this.listeners.has(eventType)) {
      const callbacks = this.listeners.get(eventType);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  send(data) {
    if (this.socket?.readyState === WebSocket.OPEN) {
      try {
        this.socket.send(JSON.stringify(data));
      } catch (error) {
        console.error('Erreur envoi WebSocket:', error);
      }
    } else {
      // Simulation locale si WebSocket non disponible
      console.log('Simulation notification:', data);
      if (data.type === 'new_order') {
        toast.success(`Nouvelle commande simulée de ${data.payload.customerName}`);
      }
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.close();
      this.socket = null;
    }
  }
}

const websocketService = new WebSocketService();
export default websocketService;