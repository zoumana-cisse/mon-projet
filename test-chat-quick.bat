@echo off
echo 🚀 Test rapide du système de chat
echo.

echo 📦 Vérification du serveur backend...
curl -s http://localhost:5000/api/health > nul
if %errorlevel% neq 0 (
    echo ❌ Serveur backend non démarré
    echo 💡 Démarrez le serveur avec: cd backend && npm start
    pause
    exit /b 1
)

echo ✅ Serveur backend actif

echo.
echo 🧪 Test de l'API de chat...
node test-chat.js

echo.
echo 🌐 URLs de test:
echo Frontend: http://localhost:3000
echo Démonstration Chat: http://localhost:3000/chat-demo
echo Page Messages: http://localhost:3000/messages
echo.

echo 👥 Comptes de test créés:
echo Acheteur: acheteur@test.com / password123
echo Vendeur: vendeur@test.com / password123
echo.

echo 📋 Comment tester:
echo 1. Connectez-vous avec le compte acheteur
echo 2. Allez sur /chat-demo pour voir les options
echo 3. Testez les différents types de chat
echo 4. Vérifiez les messages dans /messages
echo.

pause