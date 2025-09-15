@echo off
echo 🚀 Démarrage rapide Africa Export Platform
echo.

echo 📦 Installation des dépendances...
cd backend
call npm install --silent
cd ../frontend  
call npm install --silent
cd ..

echo.
echo 🔧 Vérification finale...
node verify-fixes.js

echo.
echo 🌐 Démarrage des serveurs...
start "Backend" cmd /k "cd backend && npm start"
timeout /t 2 /nobreak > nul
start "Frontend" cmd /k "cd frontend && npm start"

echo.
echo ✅ Serveurs démarrés !
echo 🌐 Frontend: http://localhost:3000
echo 🔧 Backend: http://localhost:5000
echo 📚 API Docs: http://localhost:5000/api-docs
echo.
pause