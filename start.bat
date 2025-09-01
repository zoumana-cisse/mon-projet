@echo off
echo ========================================
echo   Africa Export Platform - Demarrage
echo ========================================

echo.
echo 1. Arret des processus Node.js existants...
taskkill /f /im node.exe >nul 2>&1

echo 2. Demarrage du backend...
start "Backend" cmd /k "cd backend && npm run dev"

echo 3. Attente de 3 secondes...
timeout /t 3 /nobreak >nul

echo 4. Demarrage du frontend...
start "Frontend" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo   Projet en cours de demarrage...
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Appuyez sur une touche pour fermer cette fenetre...
pause >nul 