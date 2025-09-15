import React, { useState } from 'react';
import { toast } from 'react-hot-toast';

const TestCinetPay = () => {
  const [loading, setLoading] = useState(false);

  const testCinetPayAPI = async () => {
    setLoading(true);

    // Utiliser les bonnes clés API
    const apiKey = '92307694568a2114cda2820.06883663'; // API_KEY correct
    const siteId = '105905238'; // SITE_ID

    console.log('🔑 Clés utilisées:', { apiKey, siteId });

    // Test avec payload minimal d'abord
    const payload = {
      apikey: apiKey,
      site_id: siteId, // Garder en string
      transaction_id: 'TEST' + Date.now(),
      amount: 100,
      currency: 'XOF',
      description: 'Test',
      return_url: 'https://www.google.com',
      notify_url: 'https://www.google.com',
      customer_name: 'Test',
      customer_surname: 'User',
      customer_email: 'test@test.com',
      customer_phone_number: '+2250707070707',
      customer_address: 'Test',
      customer_city: 'Test',
      customer_country: 'CI',
      customer_state: 'Test',
      customer_zip_code: '00000'
    };

    try {
      console.log('🧪 Test payload:', payload);
      
      console.log('🚀 Envoi vers CinetPay...');

      // Utiliser l'URL sandbox
      const baseUrl = 'https://api-sandbox.cinetpay.com/v2/payment';

      const response = await fetch(baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      console.log('📡 Status HTTP:', response.status);
      console.log('📡 Headers:', Object.fromEntries(response.headers.entries()));
      
      const result = await response.json();
      console.log('📋 Réponse CinetPay:', result);
      
      if (!response.ok) {
        console.error('❌ Détails erreur:', result);
        throw new Error(`HTTP ${response.status}: ${result.message || result.description || 'Erreur inconnue'}`);
      }
      
      if (result.code === '201') {
        toast.success('✅ Test CinetPay réussi !');
        console.log('🎉 Payment URL:', result.data.payment_url);
      } else {
        toast.error(`❌ Code ${result.code}: ${result.message}`);
        console.error('❌ Erreur CinetPay:', result);
        
        // Messages d'aide selon le code d'erreur
        if (result.code === '624') {
          console.log('💡 Code 624 = Problème avec les clés API ou configuration compte');
        }
      }
    } catch (error) {
      console.error('💥 Erreur réseau:', error);
      toast.error('Erreur réseau: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={testCinetPayAPI}
        disabled={loading}
        className="bg-purple-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-purple-700 disabled:opacity-50"
        style={{ zIndex: 9999 }}
      >
        {loading ? '🔄 Test...' : '🧪 Test CinetPay'}
      </button>
    </div>
  );
};

export default TestCinetPay;