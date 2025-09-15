// Service de simulation de paiement en attendant l'activation CinetPay
class MockPaymentService {
  
  // Simuler l'initiation d'un paiement
  async initiatePayment(paymentData) {
    console.log('🎭 SIMULATION - Initiation paiement:', paymentData);
    
    // Simuler un délai réseau
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simuler un échec parfois (20% de chance)
    const success = Math.random() > 0.2;
    
    if (!success) {
      return {
        success: false,
        error: 'Simulation d\'erreur - Problème de connexion avec le service de paiement'
      };
    }
    
    // Simuler une réponse CinetPay réussie
    return {
      success: true,
      paymentUrl: `${window.location.origin}/payment/mock?transaction_id=${paymentData.transactionId}&amount=${paymentData.amount}&method=${paymentData.channels}`,
      paymentToken: 'MOCK_TOKEN_' + Date.now(),
      transactionId: paymentData.transactionId
    };
  }
  
  // Simuler la vérification du statut
  async checkPaymentStatus(transactionId) {
    console.log('🎭 SIMULATION - Vérification statut:', transactionId);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simuler un paiement réussi (50% de chance)
    const success = Math.random() > 0.5;
    
    return {
      success,
      status: success ? 'ACCEPTED' : 'REFUSED',
      amount: 1000,
      operator: 'ORANGE_MONEY_CI',
      paymentMethod: 'MOBILE_MONEY',
      data: {
        transaction_id: transactionId,
        amount: 1000,
        status: success ? 'ACCEPTED' : 'REFUSED',
        payment_method: 'MOBILE_MONEY',
        operator: 'ORANGE_MONEY_CI'
      }
    };
  }
  
  generateTransactionId() {
    return 'MOCK_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
}

export default new MockPaymentService();