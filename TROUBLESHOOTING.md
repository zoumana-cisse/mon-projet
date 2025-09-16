# 🔧 Guide de Dépannage - Africa Export Platform

## 🚨 Problème : Impossible de créer un compte

### ✅ **Solutions Rapides**

#### 1. **Vérifier que les serveurs sont démarrés**
```bash
# Backend (Port 5000)
cd backend
npm run dev

# Frontend (Port 3000) - Dans un autre terminal
cd frontend
npm start
```

#### 2. **Vérifier la base de données MongoDB**
- Assurez-vous que MongoDB est installé et en cours d'exécution
- Vérifiez la connexion dans `backend/.env` :
```bash
MONGODB_URI=mongodb://localhost:27017/africa-export
```

#### 3. **Créer le fichier .env manquant**
Créez `backend/.env` avec ces variables minimales :
```bash
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/africa-export
JWT_SECRET=your_jwt_secret_key_here
FRONTEND_URL=http://localhost:3000
```

### 🔍 **Diagnostic Détaillé**

#### **Étape 1 : Vérifier les erreurs dans la console**
1. Ouvrez les outils de développement (F12)
2. Allez dans l'onglet "Console"
3. Essayez de créer un compte
4. Notez les erreurs affichées

#### **Étape 2 : Vérifier les logs du backend**
1. Dans le terminal backend, regardez les logs
2. Les erreurs courantes :
   - `MongoDB connection failed`
   - `JWT_SECRET is not defined`
   - `Validation failed`

#### **Étape 3 : Tester l'API directement**
```bash
# Test de l'endpoint d'inscription
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User",
    "phone": "0771234567",
    "role": "user"
  }'
```

### 🛠️ **Corrections Spécifiques**

#### **Problème : "Network Error"**
**Cause** : Le backend n'est pas démarré ou inaccessible
**Solution** :
```bash
cd backend
npm install
npm run dev
```

#### **Problème : "Validation failed"**
**Cause** : Données manquantes ou invalides
**Solution** : Vérifiez que tous les champs requis sont remplis :
- Email (format valide)
- Mot de passe (minimum 6 caractères)
- Prénom et nom
- Téléphone (format valide)

#### **Problème : "User already exists"**
**Cause** : L'email est déjà utilisé
**Solution** : Utilisez un email différent ou supprimez l'utilisateur existant

#### **Problème : "MongoDB connection failed"**
**Cause** : MongoDB n'est pas démarré
**Solution** :
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

### 📋 **Checklist de Vérification**

- [ ] MongoDB est installé et démarré
- [ ] Le fichier `backend/.env` existe avec les bonnes variables
- [ ] Le backend démarre sans erreur sur le port 5000
- [ ] Le frontend démarre sans erreur sur le port 3000
- [ ] Aucune erreur dans la console du navigateur
- [ ] L'API répond aux requêtes de test

### 🚀 **Script de Démarrage Automatique**

Utilisez le script `start-dev.bat` pour démarrer automatiquement :
```bash
# Double-cliquez sur start-dev.bat
# Ou exécutez en ligne de commande :
start-dev.bat
```

### 📞 **Support**

Si le problème persiste :
1. Vérifiez les logs complets
2. Testez avec un navigateur différent
3. Vérifiez les pare-feu/antivirus
4. Contactez le support technique

### 🔧 **Commandes Utiles**

```bash
# Nettoyer et réinstaller
cd backend && rm -rf node_modules && npm install
cd frontend && rm -rf node_modules && npm install

# Vérifier les ports utilisés
netstat -ano | findstr :5000
netstat -ano | findstr :3000

# Tuer les processus sur les ports
taskkill /PID <PID> /F
```















