// Script de démarrage simple
const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Démarrage du serveur backend...');

const server = spawn('node', ['server.js'], {
  cwd: __dirname,
  stdio: 'inherit',
});

server.on('error', (err) => {
  console.error('❌ Erreur lors du démarrage:', err);
});

server.on('close', (code) => {
  console.log(`Serveur arrêté avec le code ${code}`);
});
