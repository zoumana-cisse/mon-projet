# 🚀 Guide de Démarrage - Africa Export Platform

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir installé :
- **Node.js** (version 16 ou supérieure)
- **npm** ou **yarn**
- **MongoDB** (local ou Atlas)
- **Git**

## ⚡ Démarrage Rapide

### 1. Configuration des Variables d'Environnement

#### Backend
```bash
# Copiez le fichier d'exemple
copy backend\.env.example backend\.env
```

Modifiez `backend/.env` avec vos propres valeurs :
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/africa-export-platform
JWT_SECRET=votre_secret_jwt_tres_securise
```

#### Frontend
```bash
# Copiez le fichier d'exemple
copy frontend\.env.example frontend\.env
```

Modifiez `frontend/.env` :
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 2. Installation des Dépendances

```bash
# Installation de toutes les dépendances (backend + frontend)
npm run install-all
```

### 3. Démarrage du Projet

```bash
# Démarrer backend et frontend simultanément
npm run dev
```

**Ou séparément :**

```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend  
npm run client
```

### 4. Accès à l'Application

- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:5000
- **Documentation API** : http://localhost:5000/api-docs

## 🗄️ Configuration MongoDB

### Option 1 : MongoDB Local
1. Installez MongoDB Community Edition
2. Démarrez le service MongoDB
3. Utilisez l'URI : `mongodb://localhost:27017/africa-export-platform`

### Option 2 : MongoDB Atlas (Recommandé)
1. Créez un compte sur [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Créez un nouveau cluster
3. Obtenez votre URI de connexion
4. Remplacez `MONGODB_URI` dans `.env`

## 🔐 Comptes de Test

### Administrateur
- Email : `admin@africa-export.com`
- Mot de passe : `Admin123!`

### Vendeur
- Email : `vendeur@africa-export.com`
- Mot de passe : `Vendeur123!`

### Utilisateur
- Email : `user@africa-export.com`
- Mot de passe : `User123!`

## 📁 Structure du Projet

```
africa-export-platform/
├── backend/                 # API Node.js/Express
│   ├── controllers/        # Logique métier
│   ├── models/            # Modèles MongoDB
│   ├── routes/            # Routes API
│   ├── middleware/        # Middleware personnalisé
│   └── server.js          # Point d'entrée
├── frontend/               # Application React
│   ├── src/
│   │   ├── components/    # Composants réutilisables
│   │   ├── pages/         # Pages de l'application
│   │   ├── redux/         # Gestion d'état
│   │   └── services/      # Services API
└── package.json           # Scripts principaux
```

## 🛠️ Scripts Disponibles

```bash
# Développement
npm run dev              # Démarrer backend + frontend
npm run server          # Démarrer seulement le backend
npm run client          # Démarrer seulement le frontend

# Installation
npm run install-all     # Installer toutes les dépendances

# Production
npm run build           # Build du frontend
npm start              # Démarrer en production
```

## 🔧 Fonctionnalités Disponibles

### ✅ Implémentées
- ✅ Authentification JWT complète
- ✅ Gestion des utilisateurs (User, Seller, Admin)
- ✅ Système de panier d'achat
- ✅ Interface responsive avec Tailwind CSS
- ✅ Navigation protégée par rôles
- ✅ Redux Toolkit pour la gestion d'état
- ✅ Structure API REST complète

### 🚧 À Développer
- 🚧 Pages de contenu (HomePage, ProductsPage, etc.)
- 🚧 Système de paiement (CinetPay, PayPal)
- 🚧 Upload d'images (Cloudinary)
- 🚧 Système de messagerie
- 🚧 Notifications email
- 🚧 Tests unitaires

## 🐛 Dépannage

### Erreur de connexion MongoDB
```bash
# Vérifiez que MongoDB est démarré
# Windows : services.msc -> MongoDB
# Linux/Mac : sudo systemctl start mongod
```

### Port déjà utilisé
```bash
# Changez les ports dans les fichiers .env
# Backend : PORT=5001
# Frontend : PORT=3001
```

### Erreur de dépendances
```bash
# Nettoyez et réinstallez
rm -rf node_modules package-lock.json
rm -rf backend/node_modules backend/package-lock.json  
rm -rf frontend/node_modules frontend/package-lock.json
npm run install-all
```

## 📞 Support

Pour toute question ou problème :
- 📧 Email : support@africa-export.com
- 📱 WhatsApp : +224 62 012 03 78
- 🌐 Documentation : http://localhost:5000/api-docs

---

**Développé avec ❤️ pour l'Afrique de l'Ouest**
