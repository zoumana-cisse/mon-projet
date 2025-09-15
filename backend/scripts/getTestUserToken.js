const axios = require('axios');

async function getTestUserToken() {
  try {
    const response = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'user@africa-export.com',
      password: 'User123!',
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.data && response.data.token) {
      console.log('Token JWT:', response.data.token);
    } else {
      console.error('Erreur : Token non reçu');
    }
  } catch (error) {
    console.error('Erreur lors de la connexion:', error.response ? error.response.data : error.message);
  }
}

getTestUserToken();
