@echo off
echo ========================================
echo   Africa Export Platform - Dev Mode
echo ========================================
echo.

echo [1/4] Installation des dépendances backend...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Erreur lors de l'installation backend
    pause
    exit /b 1
)

echo.
echo [2/4] Installation des dépendances frontend...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Erreur lors de l'installation frontend
    pause
    exit /b 1
)

echo.
echo [3/4] Démarrage du backend...
cd ..\backend
start "Backend Server" cmd /k "npm run dev"

echo.
echo [4/4] Démarrage du frontend...
cd ..\frontend
timeout /t 3 /nobreak >nul
start "Frontend Server" cmd /k "npm start"

echo.
echo ✅ Projet démarré avec succès !
echo.
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend:  http://localhost:5000
echo 📚 API Docs: http://localhost:5000/api-docs
echo.
echo Appuyez sur une touche pour fermer cette fenêtre...
pause >nul















