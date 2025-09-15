import React, { useState } from 'react';

const SimpleLoginPage = () => {
  const [email, setEmail] = useState('user@africa-export.com');
  const [password, setPassword] = useState('User123!');
  const [result, setResult] = useState('');

  const testLogin = async () => {
    setResult('Test en cours...');
    
    try {
      // Test direct sans Redux
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setResult(`✅ Connexion réussie! Utilisateur: ${data.data.user.firstName} ${data.data.user.lastName}`);
        localStorage.setItem('token', data.data.token);
        localStorage.setItem('user', JSON.stringify(data.data.user));
      } else {
        setResult(`❌ Erreur: ${data.message}`);
      }
      
    } catch (error) {
      setResult(`❌ Erreur réseau: ${error.message}`);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Test de Connexion Simple</h2>
      
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        style={{ width: '100%', padding: '10px', margin: '5px 0' }}
      />
      
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Mot de passe"
        style={{ width: '100%', padding: '10px', margin: '5px 0' }}
      />
      
      <button
        onClick={testLogin}
        style={{ width: '100%', padding: '10px', margin: '5px 0' }}
      >
        Tester la Connexion
      </button>
      
      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f5f5f5' }}>
        {result}
      </div>
    </div>
  );
};

export default SimpleLoginPage;