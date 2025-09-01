# 🌍 Plateforme d'Import-Export de Produits Locaux d'Afrique de l'Ouest

Une plateforme web moderne et complète pour faciliter l'import-export de produits agricoles locaux d'Afrique de l'Ouest (haricot, riz, fonio, etc.).

## 🚀 Fonctionnalités Principales

### 👥 Pour les Visiteurs
- ✅ Consultation libre du catalogue des produits
- ✅ Fiche produit détaillée avec images et descriptions
- ✅ Recherche et filtrage avancés (catégorie, prix, origine)
- ✅ Formulaire de contact / demande de devis
- ✅ Navigation responsive et moderne

### 👤 Pour les Utilisateurs
- ✅ Inscription / Connexion sécurisée avec JWT
- ✅ Tableau de bord personnel avec statistiques
- ✅ Gestion de panier d'achat complet
- ✅ Historique des commandes détaillé
- ✅ Paiement en ligne (Orange Money, MTN Mobile Money, PayPal)
- ✅ Messagerie directe avec les vendeurs
- ✅ Gestion de profil et préférences

### 🏪 Pour les Vendeurs
- ✅ Création et gestion de produits avec images
- ✅ Gestion des stocks en temps réel
- ✅ Réception et suivi des commandes
- ✅ Tableau de bord avec statistiques de vente
- ✅ Gestion des paiements et livraisons
- ✅ Profil vendeur avec informations d'entreprise

### 🔧 Pour les Administrateurs
- ✅ Gestion complète des utilisateurs
- ✅ Modération des produits et avis
- ✅ Statistiques de vente détaillées
- ✅ Gestion des commandes et paiements
- ✅ Paramétrage des options de la plateforme

## 🛠️ Technologies Utilisées

### Frontend
- **React.js 18** - Interface utilisateur moderne
- **Redux Toolkit** - Gestion d'état centralisée
- **React Router v6** - Navigation SPA
- **Tailwind CSS** - Styling moderne et responsive
- **React Hook Form** - Gestion des formulaires
- **React Query** - Gestion du cache et des requêtes
- **Axios** - Requêtes HTTP
- **React Icons** - Icônes modernes
- **React Hot Toast** - Notifications utilisateur

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web robuste
- **JWT** - Authentification sécurisée
- **Mongoose** - ODM MongoDB avec validation
- **bcryptjs** - Chiffrement des mots de passe
- **Multer** - Gestion des uploads de fichiers
- **Nodemailer** - Envoi d'emails transactionnels
- **Swagger** - Documentation API automatique

### Base de Données
- **MongoDB Atlas** - Base de données cloud scalable
- **Mongoose** - Modélisation des données avec validation

### Sécurité & Performance
- **Helmet** - Sécurité des headers HTTP
- **Rate Limiting** - Protection contre les attaques
- **CORS** - Gestion des requêtes cross-origin
- **Compression** - Optimisation des performances
- **Morgan** - Logging des requêtes

## 📦 Installation et Configuration

### Prérequis
- Node.js (v16 ou supérieur)
- npm ou yarn
- Compte MongoDB Atlas
- Compte Cloudinary (pour les images)

### 1. Cloner le projet
```bash
git clone <repository-url>
cd africa-export-platform
```

### 2. Installer les dépendances
```bash
npm run install-all
```

### 3. Configuration des variables d'environnement

#### Backend (.env)
```env
# Serveur
PORT=5000
NODE_ENV=development

# Base de données
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/africa-export

# JWT
JWT_SECRET=votre_secret_jwt_tres_securise_et_long
JWT_EXPIRES_IN=7d

# Cloudinary (Images)
CLOUDINARY_CLOUD_NAME=votre_cloud_name
CLOUDINARY_API_KEY=votre_api_key
CLOUDINARY_API_SECRET=votre_api_secret

# Email (Nodemailer)
EMAIL_USER=votre_email@gmail.com
EMAIL_PASS=votre_mot_de_passe_app
EMAIL_FROM=Africa Export Platform <noreply@africa-export.com>

# Paiements
CINETPAY_API_KEY=votre_api_key_cinetpay
CINETPAY_SITE_ID=votre_site_id

# URLs
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:5000
```

#### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_CLOUDINARY_CLOUD_NAME=votre_cloud_name
```

### 4. Lancer le développement
```bash
npm run dev
```

Le frontend sera accessible sur `http://localhost:3000`
Le backend sera accessible sur `http://localhost:5000`
La documentation API sera accessible sur `http://localhost:5000/api-docs`

## 🏗️ Structure du Projet

```
africa-export-platform/
├── frontend/                 # Application React
│   ├── public/
│   ├── src/
│   │   ├── components/      # Composants réutilisables
│   │   │   ├── auth/       # Composants d'authentification
│   │   │   ├── common/     # Composants communs
│   │   │   ├── layout/     # Header, Footer
│   │   │   └── products/   # Composants produits
│   │   ├── pages/          # Pages de l'application
│   │   │   ├── auth/       # Pages d'authentification
│   │   │   ├── user/       # Pages utilisateur
│   │   │   ├── seller/     # Pages vendeur
│   │   │   └── admin/      # Pages admin
│   │   ├── redux/          # Gestion d'état Redux
│   │   │   └── slices/     # Slices Redux
│   │   ├── services/       # Services API
│   │   ├── hooks/          # Hooks personnalisés
│   │   └── utils/          # Utilitaires
│   └── package.json
├── backend/                 # API Node.js/Express
│   ├── controllers/        # Contrôleurs
│   ├── models/            # Modèles Mongoose
│   ├── routes/            # Routes API
│   ├── middleware/        # Middleware personnalisé
│   ├── utils/             # Utilitaires
│   └── package.json
├── docs/                  # Documentation
├── package.json
└── README.md
```

## 🔐 Sécurité

- **Authentification JWT** avec expiration automatique
- **Chiffrement des mots de passe** avec bcrypt (12 rounds)
- **Validation des données** côté client et serveur
- **Protection CORS** configurée
- **Rate limiting** pour prévenir les attaques
- **Protection XSS/CSRF** avec Helmet
- **Validation des fichiers** uploadés
- **Sanitisation des données** utilisateur

## 🌐 API Documentation

L'API REST est documentée avec Swagger et accessible sur `/api-docs` en mode développement.

### Endpoints Principaux

#### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `POST /api/auth/forgot-password` - Mot de passe oublié
- `POST /api/auth/reset-password` - Réinitialisation mot de passe
- `GET /api/auth/profile` - Profil utilisateur
- `PUT /api/auth/profile` - Mise à jour profil

#### Produits
- `GET /api/products` - Liste des produits (avec filtres)
- `GET /api/products/:id` - Détails d'un produit
- `GET /api/products/featured` - Produits en vedette
- `GET /api/products/categories` - Catégories disponibles
- `POST /api/products` - Créer un produit (vendeur)
- `PUT /api/products/:id` - Modifier un produit (vendeur)
- `DELETE /api/products/:id` - Supprimer un produit (vendeur)

#### Commandes
- `GET /api/orders` - Commandes de l'utilisateur
- `GET /api/orders/:id` - Détails d'une commande
- `POST /api/orders` - Créer une commande
- `PUT /api/orders/:id/status` - Mettre à jour le statut

#### Paiements
- `POST /api/payments/initiate` - Initier un paiement
- `POST /api/payments/cinetpay/callback` - Callback CinetPay
- `GET /api/payments/verify/:id` - Vérifier un paiement

## 🚀 Déploiement

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
```

### Backend (Render/Heroku)
```bash
cd backend
npm start
```

### Variables d'environnement de production
- Configurer toutes les variables d'environnement
- Utiliser des secrets sécurisés
- Configurer les domaines autorisés en CORS
- Activer HTTPS

## 📊 Fonctionnalités Avancées

### Système de Notifications
- Notifications en temps réel
- Emails transactionnels
- Notifications push (optionnel)

### Système de Messagerie
- Chat en temps réel entre acheteurs et vendeurs
- Notifications de nouveaux messages
- Historique des conversations

### Système de Reviews
- Avis et notes sur les produits
- Modération des avis
- Statistiques de satisfaction

### Système de Favoris
- Liste de souhaits
- Produits favoris
- Recommandations personnalisées

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📞 Support

Pour toute question ou support technique :
- Email: support@africa-export.com
- Téléphone: +221 XX XXX XX XX
- Documentation: `/api-docs`

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

---

**Développé avec ❤️ pour l'Afrique de l'Ouest**

*Cette plateforme vise à connecter les producteurs locaux d'Afrique de l'Ouest avec les marchés internationaux, facilitant ainsi le commerce des produits agricoles traditionnels et contribuant au développement économique de la région.* 