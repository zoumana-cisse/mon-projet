// Service CinetPay pour les paiements
class CinetPayService {
  constructor() {
    this.baseUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000/api/payments';
  }

  // Initier un paiement
  async initiatePayment(paymentData) {
    try {
      const response = await fetch(`${this.baseUrl}/initiate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(paymentData)
      });
      const result = await response.json();
      if (result.success) {
        return {
          success: true,
          paymentUrl: result.data?.paymentUrl,
          transactionId: result.data?.transactionId
        };
      } else {
        return {
          success: false,
          error: result.message || 'Erreur lors de l’initiation du paiement'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Vérifier le statut d'un paiement
  async checkPaymentStatus(transactionId) {
    try {
      const response = await fetch(`${this.baseUrl}/verify/${transactionId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const result = await response.json();
      if (result.success) {
        return {
          success: true,
          status: result.data?.status,
          amount: result.data?.amount,
          operator: result.data?.operator,
          paymentMethod: result.data?.payment_method,
          data: result.data
        };
      } else {
        return {
          success: false,
          error: result.message || 'Erreur lors de la vérification du paiement'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Générer un ID de transaction unique
  generateTransactionId() {
    return 'TXN_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  // Obtenir les canaux de paiement disponibles
  getAvailableChannels() {
    return [
      // Orange Money
      { id: 'ORANGE_MONEY_CI', name: 'Orange Money Côte d\'Ivoire', icon: '🟠', countries: ['CI'] },
      { id: 'ORANGE_MONEY_SN', name: 'Orange Money Sénégal', icon: '🟠', countries: ['SN'] },
      { id: 'ORANGE_MONEY_ML', name: 'Orange Money Mali', icon: '🟠', countries: ['ML'] },
      { id: 'ORANGE_MONEY_BF', name: 'Orange Money Burkina Faso', icon: '🟠', countries: ['BF'] },
      { id: 'ORANGE_MONEY_NE', name: 'Orange Money Niger', icon: '🟠', countries: ['NE'] },
      { id: 'ORANGE_MONEY_GN', name: 'Orange Money Guinée', icon: '🟠', countries: ['GN'] },
      
      // MTN Mobile Money
      { id: 'MTN_MONEY_CI', name: 'MTN Mobile Money Côte d\'Ivoire', icon: '🟡', countries: ['CI'] },
      { id: 'MTN_MONEY_GH', name: 'MTN Mobile Money Ghana', icon: '🟡', countries: ['GH'] },
      { id: 'MTN_MONEY_BJ', name: 'MTN Mobile Money Bénin', icon: '🟡', countries: ['BJ'] },
      { id: 'MTN_MONEY_GN', name: 'MTN Mobile Money Guinée', icon: '🟡', countries: ['GN'] },
      { id: 'MTN_MONEY_LR', name: 'MTN Mobile Money Liberia', icon: '🟡', countries: ['LR'] },
      
      // Autres
      { id: 'MOOV_MONEY_CI', name: 'Moov Money Côte d\'Ivoire', icon: '🔵', countries: ['CI'] },
      { id: 'MOOV_MONEY_BF', name: 'Moov Money Burkina Faso', icon: '🔵', countries: ['BF'] },
      { id: 'WAVE_SN', name: 'Wave Sénégal', icon: '💙', countries: ['SN'] },
      
      // Internationaux
      { id: 'PAYPAL', name: 'PayPal', icon: '💙', countries: ['ALL'] },
      { id: 'VISA', name: 'Visa', icon: '💳', countries: ['ALL'] },
      { id: 'MASTERCARD', name: 'Mastercard', icon: '💳', countries: ['ALL'] }
    ];
  }
}

const cinetpayService = new CinetPayService();
export default cinetpayService;