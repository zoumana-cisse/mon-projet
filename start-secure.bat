@echo off
echo 🚀 Démarrage sécurisé de la plateforme Africa Export...
echo.

echo 📦 Installation des dépendances backend...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Erreur lors de l'installation des dépendances backend
    pause
    exit /b 1
)

echo.
echo 📦 Installation des dépendances frontend...
cd ../frontend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Erreur lors de l'installation des dépendances frontend
    pause
    exit /b 1
)

echo.
echo 🔧 Vérification des corrections de sécurité...
cd ..
node verify-fixes.js

echo.
echo 🌐 Démarrage des serveurs...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo API Docs: http://localhost:5000/api-docs
echo.

start "Backend Server" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak > nul
start "Frontend Server" cmd /k "cd frontend && npm start"

echo ✅ Serveurs démarrés avec succès !
echo 📖 Consultez CORRECTIONS-FINALES.md pour plus d'informations
pause