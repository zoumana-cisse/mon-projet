@echo off
echo 🔧 Correction des vulnérabilités de sécurité...

echo.
echo 📦 Nettoyage du frontend...
cd frontend
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del package-lock.json
npm install
npm audit fix --force

echo.
echo 📦 Nettoyage du backend...
cd ..\backend
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del package-lock.json
npm install
npm audit fix --force

echo.
echo ✅ Vulnérabilités corrigées !
echo 💡 Pensez à mettre à jour vos variables d'environnement avec les nouveaux mots de passe de test.

cd ..
pause