const axios = require('axios');

async function testBackend() {
  try {
    console.log('🧪 Test de connexion au backend...');
    
    // Test de santé du serveur
    const healthResponse = await axios.get('http://localhost:5000/api/health');
    console.log('✅ Backend accessible:', healthResponse.data.message);
    
    // Test de récupération des produits
    const productsResponse = await axios.get('http://localhost:5000/api/products');
    console.log(`✅ ${productsResponse.data.data.length} produits trouvés`);
    
    console.log('\n🎉 Backend fonctionne correctement!');
    
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.error('❌ Backend non accessible. Assurez-vous que le serveur est démarré sur le port 5000');
    } else {
      console.error('❌ Erreur:', error.response?.data || error.message);
    }
  }
}

testBackend();