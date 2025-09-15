# 🚀 Africa Export - Marketplace Africain

Une plateforme de marketplace complète pour l'Afrique, développée avec React.js et Node.js.

## 📋 Table des matières

- [Fonctionnalités](#-fonctionnalités)
- [Technologies utilisées](#-technologies-utilisées)
- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Lancement](#-lancement)
- [Utilisation](#-utilisation)
- [API Documentation](#-api-documentation)
- [Structure du projet](#-structure-du-projet)
- [Tests](#-tests)
- [Déploiement](#-déploiement)
- [Contribution](#-contribution)
- [Support](#-support)

## ✨ Fonctionnalités

### 👥 Gestion des utilisateurs
- **Inscription/Connexion** avec authentification JWT
- **Rôles multiples** : Admin, Vendeur, Acheteur
- **Vérification email** et réinitialisation de mot de passe
- **Profils utilisateurs** complets avec gestion des informations

### 🛍️ Marketplace
- **Catalogue produits** avec recherche et filtres avancés
- **Gestion des produits** pour les vendeurs (CRUD complet)
- **Catégories** et tags pour une meilleure organisation
- **Images multiples** et descriptions détaillées
- **Système d'approbation** des produits par les administrateurs

### 🛒 Système de commandes
- **Panier d'achat** avec gestion des quantités
- **Processus de commande** complet
- **Suivi des commandes** en temps réel
- **Historique des commandes** pour chaque utilisateur
- **Statuts de commande** : En attente, Confirmée, Expédiée, Livrée, Annulée

### 💰 Gestion financière
- **Calcul automatique** des prix et taxes
- **Système de commission** pour la plateforme (5%)
- **Génération de factures** PDF
- **Historique des transactions**
- **Statistiques de revenus** pour vendeurs et admin

### 🔐 Administration
- **Dashboard admin** complet avec statistiques en temps réel
- **Gestion des utilisateurs** (suspendre, réactiver, supprimer)
- **Modération des produits** (approbation, refus)
- **Gestion des commandes** et litiges
- **Paramètres système** configurables
- **Logs de sécurité** et monitoring

### 📊 Analytics et rapports
- **Statistiques détaillées** : utilisateurs, produits, commandes, revenus
- **Top vendeurs** et produits populaires
- **Tendances** et analyses de performance
- **Rapports mensuels/hebdomadaires**
- **Graphiques interactifs** avec données en temps réel

### 🔒 Sécurité
- **Authentification JWT** sécurisée
- **Hachage des mots de passe** avec bcrypt
- **Validation des données** côté serveur et client
- **Protection CORS** configurée
- **Rate limiting** pour éviter les abus
- **Logs d'audit** pour toutes les actions sensibles

## 🛠️ Technologies utilisées

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MongoDB** - Base de données NoSQL
- **Mongoose** - ODM pour MongoDB
- **JWT** - Authentification
- **bcryptjs** - Hachage des mots de passe
- **Socket.io** - Communication temps réel
- **Multer** - Upload de fichiers
- **Cors** - Gestion CORS
- **Helmet** - Sécurité HTTP
- **Morgan** - Logging HTTP

### Frontend
- **React.js** - Framework UI
- **Redux Toolkit** - Gestion d'état
- **React Query** - Gestion des données serveur
- **React Router** - Navigation
- **Axios** - Client HTTP
- **Tailwind CSS** - Framework CSS
- **React Icons** - Icônes
- **React Hot Toast** - Notifications
- **React Hook Form** - Gestion des formulaires

### Outils de développement
- **ESLint** - Linting JavaScript
- **Prettier** - Formatage de code
- **Nodemon** - Redémarrage automatique
- **Concurrently** - Exécution parallèle de scripts

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** (version 14 ou supérieure)
- **npm** ou **yarn**
- **MongoDB** (local ou cloud)
- **Git**

## 🚀 Installation

### 1. Cloner le repository

```bash
git clone <url-du-repository>
cd africa-export-marketplace
```

### 2. Installer les dépendances backend

```bash
cd backend
npm install
```

### 3. Installer les dépendances frontend

```bash
cd ../frontend
npm install
```

## ⚙️ Configuration

### 1. Configuration de la base de données

Créez un fichier `.env` dans le dossier `backend` :

```env
# Base de données
MONGODB_URI=mongodb://localhost:27017/africa-export

# JWT
JWT_SECRET=votre_secret_jwt_tres_securise
JWT_EXPIRE=7d

# Port
PORT=5000

# Email (optionnel)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=votre_email@gmail.com
EMAIL_PASS=votre_mot_de_passe_app

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### 2. Configuration MongoDB

Assurez-vous que MongoDB est en cours d'exécution :

```bash
# Démarrer MongoDB (Linux/Mac)
sudo systemctl start mongod

# Démarrer MongoDB (Windows)
net start MongoDB
```

### 3. Données initiales

Le système créera automatiquement les comptes par défaut au premier démarrage :

- **Admin** : `admin@africa-export.com` / `Admin123!`
- **Vendeur** : `vendeur@africa-export.com` / `Vendeur123!`
- **Acheteur** : `acheteur@africa-export.com` / `User123!`

## 🚀 Lancement

### Développement

#### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

#### Terminal 2 - Frontend
```bash
cd frontend
npm start
```

### Production

#### Backend
```bash
cd backend
npm start
```

#### Frontend
```bash
cd frontend
npm run build
npm install -g serve
serve -s build
```

## 💻 Utilisation

### Accès à l'application

1. **Frontend** : http://localhost:3000
2. **Backend API** : http://localhost:5000
3. **Documentation API** : http://localhost:5000/api-docs

### Comptes de test

| Rôle | Email | Mot de passe | Description |
|------|-------|--------------|-------------|
| Admin | admin@africa-export.com | Admin123! | Accès complet à l'administration |
| Vendeur | vendeur@africa-export.com | Vendeur123! | Peut créer et gérer des produits |
| Acheteur | acheteur@africa-export.com | User123! | Peut acheter des produits |

### Workflow principal

1. **Inscription** d'un nouveau compte
2. **Vérification** de l'email (simulée)
3. **Connexion** à la plateforme
4. **Navigation** selon le rôle :
   - **Acheteur** : Parcourir et acheter des produits
   - **Vendeur** : Créer et gérer un catalogue
   - **Admin** : Superviser la plateforme

## 📚 API Documentation

### Endpoints principaux

#### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `POST /api/auth/logout` - Déconnexion
- `POST /api/auth/forgot-password` - Mot de passe oublié
- `POST /api/auth/reset-password/:token` - Réinitialisation

#### Produits
- `GET /api/products` - Liste des produits
- `GET /api/products/:id` - Détail d'un produit
- `POST /api/products` - Créer un produit (vendeur)
- `PUT /api/products/:id` - Modifier un produit
- `DELETE /api/products/:id` - Supprimer un produit

#### Commandes
- `GET /api/orders` - Liste des commandes
- `POST /api/orders` - Créer une commande
- `GET /api/orders/:id` - Détail d'une commande
- `PUT /api/orders/:id/status` - Mettre à jour le statut

#### Administration
- `GET /api/admin/dashboard` - Statistiques admin
- `GET /api/admin/users` - Gestion des utilisateurs
- `GET /api/admin/products` - Gestion des produits
- `GET /api/admin/orders` - Gestion des commandes

### Authentification

Tous les endpoints protégés nécessitent un token JWT dans l'en-tête :

```javascript
Authorization: Bearer <votre_token_jwt>
```

## 📁 Structure du projet

```
africa-export-marketplace/
├── backend/
│   ├── controllers/          # Contrôleurs API
│   │   ├── authController.js
│   │   ├── adminController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   └── userController.js
│   ├── models/              # Modèles Mongoose
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/              # Routes API
│   │   ├── auth.js
│   │   ├── admin.js
│   │   ├── products.js
│   │   ├── orders.js
│   │   └── users.js
│   ├── middleware/          # Middlewares
│   │   ├── auth.js
│   │   ├── validation.js
│   │   └── errorHandler.js
│   ├── services/            # Services métier
│   ├── utils/               # Utilitaires
│   ├── scripts/             # Scripts de maintenance
│   ├── server.js            # Point d'entrée
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Composants réutilisables
│   │   │   ├── layout/
│   │   │   ├── forms/
│   │   │   └── navigation/
│   │   ├── pages/           # Pages de l'application
│   │   │   ├── auth/
│   │   │   ├── admin/
│   │   │   ├── seller/
│   │   │   └── buyer/
│   │   ├── services/        # Services API
│   │   ├── store/           # Store Redux
│   │   ├── hooks/           # Hooks personnalisés
│   │   ├── utils/           # Utilitaires
│   │   ├── App.js           # Composant principal
│   │   └── index.js         # Point d'entrée
│   ├── public/              # Fichiers statiques
│   └── package.json
├── docs/                    # Documentation
├── tests/                   # Tests
└── README.md
```

## 🧪 Tests

### Tests backend
```bash
cd backend
npm test
```

### Tests frontend
```bash
cd frontend
npm test
```

### Tests d'intégration
```bash
npm run test:integration
```

## 🚀 Déploiement

### Docker

```bash
# Construire les images
docker-compose build

# Démarrer les services
docker-compose up -d
```

### Heroku

```bash
# Backend
cd backend
heroku create africa-export-backend
git subtree push --prefix backend heroku main

# Frontend
cd frontend
heroku create africa-export-frontend
git subtree push --prefix frontend heroku main
```

### VPS/Cloud

1. **Préparer le serveur**
```bash
# Installer Node.js, MongoDB, Nginx
sudo apt update
sudo apt install nodejs npm mongodb nginx

# Cloner le projet
git clone <repository>
cd africa-export-marketplace
```

2. **Configurer Nginx**
```nginx
server {
    listen 80;
    server_name votre-domaine.com;
    
    location /api {
        proxy_pass http://localhost:5000;
    }
    
    location / {
        proxy_pass http://localhost:3000;
    }
}
```

3. **Démarrer avec PM2**
```bash
npm install -g pm2

# Backend
cd backend
pm2 start server.js --name "africa-export-backend"

# Frontend
cd frontend
npm run build
pm2 serve build 3000 --name "africa-export-frontend"
```

## 🤝 Contribution

1. **Fork** le projet
2. **Créer** une branche feature (`git checkout -b feature/nouvelle-fonctionnalite`)
3. **Commit** les changements (`git commit -m 'Ajouter nouvelle fonctionnalité'`)
4. **Push** vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. **Ouvrir** une Pull Request

### Guidelines de contribution

- Suivre les conventions de nommage
- Ajouter des tests pour les nouvelles fonctionnalités
- Documenter le code
- Respecter la structure existante

## 🆘 Support

### Documentation
- [Documentation API](http://localhost:5000/api-docs)
- [Guide utilisateur](docs/user-guide.md)
- [Guide développeur](docs/developer-guide.md)

### Contact
- **Email** : support@africa-export.com
- **Issues** : [GitHub Issues](https://github.com/votre-repo/issues)

### FAQ

**Q: Comment réinitialiser les mots de passe ?**
R: Utilisez la fonctionnalité "Mot de passe oublié" ou contactez l'administrateur.

**Q: Comment ajouter de nouvelles catégories de produits ?**
R: Les catégories sont définies dans le modèle Product. Contactez un développeur.

**Q: Comment configurer les paiements ?**
R: Intégrez un service de paiement (Stripe, PayPal, etc.) dans les contrôleurs de commande.

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 🙏 Remerciements

- **React.js** pour le framework frontend
- **Express.js** pour le framework backend
- **MongoDB** pour la base de données
- **Tailwind CSS** pour le design
- **Communauté open source** pour les packages utilisés

---

**Développé avec ❤️ pour l'Afrique**

*Africa Export - Connecter l'Afrique au monde* 🌍