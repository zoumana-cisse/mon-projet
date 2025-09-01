# 🌍 Africa Export Platform - Guide de Démarrage

## 🚀 Démarrage Rapide

### Option 1: Script Automatique (Recommandé)
Double-cliquez sur le fichier `start.bat` dans le dossier racine.

### Option 2: Démarrage Manuel

1. **Arrêter les processus existants :**
   ```bash
   taskkill /f /im node.exe
   ```

2. **Démarrer le backend :**
   ```bash
   cd backend
   npm run dev
   ```

3. **Dans un nouveau terminal, démarrer le frontend :**
   ```bash
   cd frontend
   npm start
   ```

## 📍 Accès aux Services

- **🌐 Frontend (Interface utilisateur) :** http://localhost:3000
- **🔧 Backend (API) :** http://localhost:5000
- **📚 Documentation API :** http://localhost:5000/api-docs
- **🏥 Health Check :** http://localhost:5000/api/health

## 🛠️ Fonctionnalités Disponibles

### 👥 Utilisateurs
- ✅ Inscription/Connexion
- ✅ Profil utilisateur
- ✅ Catalogue de produits
- ✅ Panier d'achat
- ✅ Commandes

### 🏪 Vendeurs
- ✅ Tableau de bord vendeur
- ✅ Gestion des produits
- ✅ Ajout de produits
- ✅ Suivi des ventes

### 👨‍💼 Administrateurs
- ✅ Tableau de bord admin
- ✅ Gestion des utilisateurs
- ✅ Modération des produits
- ✅ Statistiques

## 🎨 Interface Graphique

L'interface comprend :
- **Page d'accueil** avec présentation des produits africains
- **Catalogue** (céréales, légumineuses, fruits, épices)
- **Système d'authentification** complet
- **Tableaux de bord** pour chaque type d'utilisateur
- **Design responsive** moderne avec Tailwind CSS

## 🔧 Technologies Utilisées

- **Frontend :** React, Redux Toolkit, Tailwind CSS
- **Backend :** Node.js, Express, MongoDB
- **Base de données :** MongoDB
- **Authentification :** JWT

## ⚠️ En cas de Problème

1. **Ports occupés :** Utilisez le script `start.bat`
2. **Erreurs de compilation :** Vérifiez que toutes les dépendances sont installées
3. **Base de données :** Assurez-vous que MongoDB est accessible

## 📞 Support

Pour toute question ou problème, consultez les logs dans les terminaux de démarrage. 