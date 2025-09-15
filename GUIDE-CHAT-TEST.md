# 💬 Guide de Test du Chat

## 🚀 Démarrage Rapide

### 1. Démarrer le Serveur Backend
```bash
cd backend
npm start
```
**Vérifiez** : Le serveur doit afficher "🚀 Serveur démarré sur le port 5000"

### 2. Démarrer le Frontend
```bash
cd frontend
npm start
```
**Vérifiez** : Le frontend s'ouvre sur http://localhost:3000

### 3. Créer des Comptes de Test

#### Compte Vendeur
- **Email** : `marie.diallo@test.com`
- **Password** : `password123`
- **Rôle** : Vendeur
- **Nom** : Marie Diallo

#### Compte Acheteur  
- **Email** : `jean.dupont@test.com`
- **Password** : `password123`
- **Rôle** : Utilisateur
- **Nom** : Jean Dupont

## 🧪 Tests à Effectuer

### Test 1 : Chat depuis une Carte Produit
1. **Se connecter** avec le compte acheteur
2. **Aller** sur `/products`
3. **Cliquer** sur "Contacter" sur une carte produit
4. **Choisir** un message rapide ou écrire un message personnalisé
5. **Vérifier** : Message "Message envoyé !" apparaît

### Test 2 : Chat depuis Page Produit
1. **Cliquer** sur "Voir" sur une carte produit
2. **Faire défiler** jusqu'aux boutons d'action
3. **Cliquer** sur "Contacter [Nom du vendeur]"
4. **Utiliser** la fenêtre de chat qui s'ouvre
5. **Vérifier** : Messages s'affichent en temps réel

### Test 3 : Page Messages Complète
1. **Aller** sur `/messages` (lien dans le menu utilisateur)
2. **Voir** la liste des conversations à gauche
3. **Cliquer** sur une conversation
4. **Voir** les messages à droite
5. **Envoyer** de nouveaux messages

### Test 4 : Démonstration Interactive
1. **Aller** sur `/chat-demo`
2. **Tester** les 3 types de chat :
   - Chat Rapide (messages prédéfinis)
   - Chat Complet (fenêtre flottante)
   - Page Messages (interface complète)

## 🔧 Résolution des Problèmes

### Erreur "Vendeur non identifié"
**Cause** : Le produit n'a pas d'informations de vendeur
**Solution** : 
1. Se connecter en tant que vendeur
2. Créer un nouveau produit
3. Tester le chat sur ce nouveau produit

### Erreur "Erreur lors de l'envoi du message"
**Causes possibles** :
1. **Token expiré** → Se reconnecter
2. **Serveur arrêté** → Redémarrer le backend
3. **Données manquantes** → Vérifier la console du navigateur

### Debug des Données
Le composant `ChatDebug` affiche temporairement :
- ID du produit
- Informations du vendeur
- Structure des données

## 📱 Interface Utilisateur

### QuickChat (Messages Rapides)
- **Bouton** : "Contacter" sur les cartes produits
- **Messages prédéfinis** :
  - "Bonjour, je suis intéressé par [Produit]"
  - "Quel est le prix pour une grande quantité ?"
  - "Pouvez-vous me donner plus d'informations ?"
  - "Quels sont vos délais de livraison ?"
- **Message personnalisé** : Input libre

### ChatWindow (Fenêtre Complète)
- **Position** : Flottante en bas à droite
- **Fonctionnalités** :
  - Messages en temps réel
  - Scroll automatique
  - Timestamps
  - Indicateurs de lecture

### MessagesPage (Page Complète)
- **Layout** : Deux colonnes
- **Gauche** : Liste des conversations
- **Droite** : Messages de la conversation sélectionnée

## 🎯 Scénarios de Test Complets

### Scénario 1 : Premier Contact
1. **Acheteur** découvre un produit
2. **Clic** sur "Contacter" 
3. **Sélection** d'un message rapide
4. **Vendeur** reçoit le message
5. **Conversation** démarre

### Scénario 2 : Négociation
1. **Acheteur** demande le prix pour une grande quantité
2. **Vendeur** propose un tarif dégressif
3. **Acheteur** négocie les conditions
4. **Accord** sur les modalités

### Scénario 3 : Support Client
1. **Acheteur** a une question technique
2. **Vendeur** fournit des détails
3. **Échange** d'informations complémentaires
4. **Résolution** de la demande

## ✅ Checklist de Validation

- [ ] Serveur backend démarré (port 5000)
- [ ] Frontend démarré (port 3000)
- [ ] Comptes vendeur et acheteur créés
- [ ] Chat rapide fonctionne
- [ ] Chat complet fonctionne
- [ ] Page Messages accessible
- [ ] Messages sauvegardés
- [ ] Interface responsive
- [ ] Gestion d'erreurs active

## 🚀 Prêt pour la Production

Une fois tous les tests validés, le système de chat est **prêt pour la production** avec :
- ✅ Sécurité complète (authentification JWT)
- ✅ Interface utilisateur moderne
- ✅ Gestion d'erreurs robuste
- ✅ Responsive design
- ✅ Performance optimisée

---

**Le chat permet maintenant une communication fluide entre vendeurs et acheteurs sur la plateforme Africa Export !** 🎉