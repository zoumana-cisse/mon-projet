const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function createNewAccount() {
  try {
    console.log('👤 Création d\'un nouveau compte...\n');

    // Utiliser un email unique avec timestamp
    const timestamp = Date.now();
    const userData = {
      firstName: 'Nouveau',
      lastName: 'Utilisateur',
      email: `nouveau${timestamp}@test.com`,
      password: 'password123',
      confirmPassword: 'password123',
      role: 'user',
      phone: '771234567',
      country: 'SN',
      terms: true
    };

    console.log('1. Création du compte...');
    console.log(`   Email: ${userData.email}`);
    console.log(`   Mot de passe: ${userData.password}`);
    
    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    
    console.log('✅ Compte créé avec succès!');
    console.log('   Réponse complète:', JSON.stringify(registerResponse.data, null, 2));

    // Test de connexion immédiat
    console.log('\n2. Test de connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });
    
    console.log('✅ Connexion réussie!');
    console.log('   Réponse de connexion:', JSON.stringify(loginResponse.data, null, 2));

    // Test du profil
    console.log('\n3. Test du profil...');
    const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${loginResponse.data.token}` }
    });
    
    console.log('✅ Profil récupéré avec succès!');
    console.log(`   Email: ${profileResponse.data.user.email}`);

    console.log('\n🎉 Compte de test fonctionnel!');
    console.log(`📧 Email: ${userData.email}`);
    console.log(`🔑 Mot de passe: ${userData.password}`);

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
    
    if (error.response?.data?.errors) {
      error.response.data.errors.forEach(err => {
        console.error(`  - ${err.msg}`);
      });
    }
  }
}

createNewAccount();

















const API_BASE_URL = 'http://localhost:5000/api';

async function createNewAccount() {
  try {
    console.log('👤 Création d\'un nouveau compte...\n');

    // Utiliser un email unique avec timestamp
    const timestamp = Date.now();
    const userData = {
      firstName: 'Nouveau',
      lastName: 'Utilisateur',
      email: `nouveau${timestamp}@test.com`,
      password: 'password123',
      confirmPassword: 'password123',
      role: 'user',
      phone: '771234567',
      country: 'SN',
      terms: true
    };

    console.log('1. Création du compte...');
    console.log(`   Email: ${userData.email}`);
    console.log(`   Mot de passe: ${userData.password}`);
    
    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    
    console.log('✅ Compte créé avec succès!');
    console.log('   Réponse complète:', JSON.stringify(registerResponse.data, null, 2));

    // Test de connexion immédiat
    console.log('\n2. Test de connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });
    
    console.log('✅ Connexion réussie!');
    console.log('   Réponse de connexion:', JSON.stringify(loginResponse.data, null, 2));

    // Test du profil
    console.log('\n3. Test du profil...');
    const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${loginResponse.data.token}` }
    });
    
    console.log('✅ Profil récupéré avec succès!');
    console.log(`   Email: ${profileResponse.data.user.email}`);

    console.log('\n🎉 Compte de test fonctionnel!');
    console.log(`📧 Email: ${userData.email}`);
    console.log(`🔑 Mot de passe: ${userData.password}`);

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
    
    if (error.response?.data?.errors) {
      error.response.data.errors.forEach(err => {
        console.error(`  - ${err.msg}`);
      });
    }
  }
}

createNewAccount();
















const API_BASE_URL = 'http://localhost:5000/api';

async function createNewAccount() {
  try {
    console.log('👤 Création d\'un nouveau compte...\n');

    // Utiliser un email unique avec timestamp
    const timestamp = Date.now();
    const userData = {
      firstName: 'Nouveau',
      lastName: 'Utilisateur',
      email: `nouveau${timestamp}@test.com`,
      password: 'password123',
      confirmPassword: 'password123',
      role: 'user',
      phone: '771234567',
      country: 'SN',
      terms: true
    };

    console.log('1. Création du compte...');
    console.log(`   Email: ${userData.email}`);
    console.log(`   Mot de passe: ${userData.password}`);
    
    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    
    console.log('✅ Compte créé avec succès!');
    console.log('   Réponse complète:', JSON.stringify(registerResponse.data, null, 2));

    // Test de connexion immédiat
    console.log('\n2. Test de connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });
    
    console.log('✅ Connexion réussie!');
    console.log('   Réponse de connexion:', JSON.stringify(loginResponse.data, null, 2));

    // Test du profil
    console.log('\n3. Test du profil...');
    const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${loginResponse.data.token}` }
    });
    
    console.log('✅ Profil récupéré avec succès!');
    console.log(`   Email: ${profileResponse.data.user.email}`);

    console.log('\n🎉 Compte de test fonctionnel!');
    console.log(`📧 Email: ${userData.email}`);
    console.log(`🔑 Mot de passe: ${userData.password}`);

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
    
    if (error.response?.data?.errors) {
      error.response.data.errors.forEach(err => {
        console.error(`  - ${err.msg}`);
      });
    }
  }
}

createNewAccount();

















const API_BASE_URL = 'http://localhost:5000/api';

async function createNewAccount() {
  try {
    console.log('👤 Création d\'un nouveau compte...\n');

    // Utiliser un email unique avec timestamp
    const timestamp = Date.now();
    const userData = {
      firstName: 'Nouveau',
      lastName: 'Utilisateur',
      email: `nouveau${timestamp}@test.com`,
      password: 'password123',
      confirmPassword: 'password123',
      role: 'user',
      phone: '771234567',
      country: 'SN',
      terms: true
    };

    console.log('1. Création du compte...');
    console.log(`   Email: ${userData.email}`);
    console.log(`   Mot de passe: ${userData.password}`);
    
    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    
    console.log('✅ Compte créé avec succès!');
    console.log('   Réponse complète:', JSON.stringify(registerResponse.data, null, 2));

    // Test de connexion immédiat
    console.log('\n2. Test de connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });
    
    console.log('✅ Connexion réussie!');
    console.log('   Réponse de connexion:', JSON.stringify(loginResponse.data, null, 2));

    // Test du profil
    console.log('\n3. Test du profil...');
    const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${loginResponse.data.token}` }
    });
    
    console.log('✅ Profil récupéré avec succès!');
    console.log(`   Email: ${profileResponse.data.user.email}`);

    console.log('\n🎉 Compte de test fonctionnel!');
    console.log(`📧 Email: ${userData.email}`);
    console.log(`🔑 Mot de passe: ${userData.password}`);

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
    
    if (error.response?.data?.errors) {
      error.response.data.errors.forEach(err => {
        console.error(`  - ${err.msg}`);
      });
    }
  }
}

createNewAccount();




















const API_BASE_URL = 'http://localhost:5000/api';

async function createNewAccount() {
  try {
    console.log('👤 Création d\'un nouveau compte...\n');

    // Utiliser un email unique avec timestamp
    const timestamp = Date.now();
    const userData = {
      firstName: 'Nouveau',
      lastName: 'Utilisateur',
      email: `nouveau${timestamp}@test.com`,
      password: 'password123',
      confirmPassword: 'password123',
      role: 'user',
      phone: '771234567',
      country: 'SN',
      terms: true
    };

    console.log('1. Création du compte...');
    console.log(`   Email: ${userData.email}`);
    console.log(`   Mot de passe: ${userData.password}`);
    
    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    
    console.log('✅ Compte créé avec succès!');
    console.log('   Réponse complète:', JSON.stringify(registerResponse.data, null, 2));

    // Test de connexion immédiat
    console.log('\n2. Test de connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });
    
    console.log('✅ Connexion réussie!');
    console.log('   Réponse de connexion:', JSON.stringify(loginResponse.data, null, 2));

    // Test du profil
    console.log('\n3. Test du profil...');
    const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${loginResponse.data.token}` }
    });
    
    console.log('✅ Profil récupéré avec succès!');
    console.log(`   Email: ${profileResponse.data.user.email}`);

    console.log('\n🎉 Compte de test fonctionnel!');
    console.log(`📧 Email: ${userData.email}`);
    console.log(`🔑 Mot de passe: ${userData.password}`);

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
    
    if (error.response?.data?.errors) {
      error.response.data.errors.forEach(err => {
        console.error(`  - ${err.msg}`);
      });
    }
  }
}

createNewAccount();

















const API_BASE_URL = 'http://localhost:5000/api';

async function createNewAccount() {
  try {
    console.log('👤 Création d\'un nouveau compte...\n');

    // Utiliser un email unique avec timestamp
    const timestamp = Date.now();
    const userData = {
      firstName: 'Nouveau',
      lastName: 'Utilisateur',
      email: `nouveau${timestamp}@test.com`,
      password: 'password123',
      confirmPassword: 'password123',
      role: 'user',
      phone: '771234567',
      country: 'SN',
      terms: true
    };

    console.log('1. Création du compte...');
    console.log(`   Email: ${userData.email}`);
    console.log(`   Mot de passe: ${userData.password}`);
    
    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    
    console.log('✅ Compte créé avec succès!');
    console.log('   Réponse complète:', JSON.stringify(registerResponse.data, null, 2));

    // Test de connexion immédiat
    console.log('\n2. Test de connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });
    
    console.log('✅ Connexion réussie!');
    console.log('   Réponse de connexion:', JSON.stringify(loginResponse.data, null, 2));

    // Test du profil
    console.log('\n3. Test du profil...');
    const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${loginResponse.data.token}` }
    });
    
    console.log('✅ Profil récupéré avec succès!');
    console.log(`   Email: ${profileResponse.data.user.email}`);

    console.log('\n🎉 Compte de test fonctionnel!');
    console.log(`📧 Email: ${userData.email}`);
    console.log(`🔑 Mot de passe: ${userData.password}`);

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
    
    if (error.response?.data?.errors) {
      error.response.data.errors.forEach(err => {
        console.error(`  - ${err.msg}`);
      });
    }
  }
}

createNewAccount();
















const API_BASE_URL = 'http://localhost:5000/api';

async function createNewAccount() {
  try {
    console.log('👤 Création d\'un nouveau compte...\n');

    // Utiliser un email unique avec timestamp
    const timestamp = Date.now();
    const userData = {
      firstName: 'Nouveau',
      lastName: 'Utilisateur',
      email: `nouveau${timestamp}@test.com`,
      password: 'password123',
      confirmPassword: 'password123',
      role: 'user',
      phone: '771234567',
      country: 'SN',
      terms: true
    };

    console.log('1. Création du compte...');
    console.log(`   Email: ${userData.email}`);
    console.log(`   Mot de passe: ${userData.password}`);
    
    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    
    console.log('✅ Compte créé avec succès!');
    console.log('   Réponse complète:', JSON.stringify(registerResponse.data, null, 2));

    // Test de connexion immédiat
    console.log('\n2. Test de connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });
    
    console.log('✅ Connexion réussie!');
    console.log('   Réponse de connexion:', JSON.stringify(loginResponse.data, null, 2));

    // Test du profil
    console.log('\n3. Test du profil...');
    const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${loginResponse.data.token}` }
    });
    
    console.log('✅ Profil récupéré avec succès!');
    console.log(`   Email: ${profileResponse.data.user.email}`);

    console.log('\n🎉 Compte de test fonctionnel!');
    console.log(`📧 Email: ${userData.email}`);
    console.log(`🔑 Mot de passe: ${userData.password}`);

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
    
    if (error.response?.data?.errors) {
      error.response.data.errors.forEach(err => {
        console.error(`  - ${err.msg}`);
      });
    }
  }
}

createNewAccount();

















const API_BASE_URL = 'http://localhost:5000/api';

async function createNewAccount() {
  try {
    console.log('👤 Création d\'un nouveau compte...\n');

    // Utiliser un email unique avec timestamp
    const timestamp = Date.now();
    const userData = {
      firstName: 'Nouveau',
      lastName: 'Utilisateur',
      email: `nouveau${timestamp}@test.com`,
      password: 'password123',
      confirmPassword: 'password123',
      role: 'user',
      phone: '771234567',
      country: 'SN',
      terms: true
    };

    console.log('1. Création du compte...');
    console.log(`   Email: ${userData.email}`);
    console.log(`   Mot de passe: ${userData.password}`);
    
    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    
    console.log('✅ Compte créé avec succès!');
    console.log('   Réponse complète:', JSON.stringify(registerResponse.data, null, 2));

    // Test de connexion immédiat
    console.log('\n2. Test de connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });
    
    console.log('✅ Connexion réussie!');
    console.log('   Réponse de connexion:', JSON.stringify(loginResponse.data, null, 2));

    // Test du profil
    console.log('\n3. Test du profil...');
    const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${loginResponse.data.token}` }
    });
    
    console.log('✅ Profil récupéré avec succès!');
    console.log(`   Email: ${profileResponse.data.user.email}`);

    console.log('\n🎉 Compte de test fonctionnel!');
    console.log(`📧 Email: ${userData.email}`);
    console.log(`🔑 Mot de passe: ${userData.password}`);

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
    
    if (error.response?.data?.errors) {
      error.response.data.errors.forEach(err => {
        console.error(`  - ${err.msg}`);
      });
    }
  }
}

createNewAccount();



























