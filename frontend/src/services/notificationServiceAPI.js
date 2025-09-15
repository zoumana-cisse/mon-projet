// Service API pour les notifications backend

class NotificationAPIService {
  // Récupérer les notifications depuis l'API backend
  async getNotifications() {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000/api'}/notifications`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la récupération des notifications');
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Erreur API notifications:', error);
      throw error;
    }
  }

  // Marquer une notification comme lue via API
  async markAsRead(notificationId) {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000/api'}/notifications/${notificationId}/read`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la mise à jour de la notification');
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Erreur API markAsRead:', error);
      throw error;
    }
  }

  // Marquer toutes les notifications comme lues via API
  async markAllAsRead() {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000/api'}/notifications/mark-all-read`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la mise à jour des notifications');
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Erreur API markAllAsRead:', error);
      throw error;
    }
  }

  // Supprimer une notification via API
  async deleteNotification(notificationId) {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000/api'}/notifications/${notificationId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la suppression de la notification');
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Erreur API deleteNotification:', error);
      throw error;
    }
  }
}

export default new NotificationAPIService();
