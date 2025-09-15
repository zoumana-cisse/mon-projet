# 🔧 Correction Menu Administration

## 🚨 Problème
Le menu "Administration" ne s'affiche pas pour l'utilisateur admin.

## 🔍 Diagnostic

### 1. Ouvrir la Console du Navigateur
1. Appuyez sur **F12**
2. Allez dans l'onglet **Console**
3. Copiez-collez ce code et appuyez sur Entrée :

```javascript
// Script simple pour vérifier l'utilisateur admin
console.log('=== VÉRIFICATION ADMIN ===');

const user = JSON.parse(localStorage.getItem('user') || '{}');
const token = localStorage.getItem('token');

console.log('Utilisateur connecté:', user);
console.log('Email:', user.email);
console.log('Rôle:', user.role);
console.log('Token présent:', !!token);

if (user.email === 'admin@africa-export.com') {
  console.log('✅ Email admin correct');
  
  if (user.role === 'admin') {
    console.log('✅ Rôle admin correct');
    console.log('Le menu Administration devrait apparaître');
  } else {
    console.log('❌ Rôle incorrect:', user.role);
    console.log('Correction du rôle...');
    user.role = 'admin';
    localStorage.setItem('user', JSON.stringify(user));
    console.log('✅ Rôle corrigé, rechargez la page');
    location.reload();
  }
} else {
  console.log('❌ Ce n\'est pas le compte admin');
  console.log('Connectez-vous avec admin@africa-export.com');
}

console.log('=== FIN VÉRIFICATION ===');
```

### 2. Solutions Rapides

#### Solution A : Correction automatique
Le script ci-dessus corrige automatiquement le rôle si nécessaire.

#### Solution B : Reconnexion
1. Déconnectez-vous
2. Reconnectez-vous avec `admin@africa-export.com / Admin123!`
3. Le menu devrait apparaître

#### Solution C : Vider le cache
1. Appuyez sur **Ctrl+Shift+R** pour vider le cache
2. Reconnectez-vous

### 3. Vérification Finale
Après correction, vous devriez voir dans le menu déroulant :
- Tableau de bord
- Profil  
- Mes commandes
- Messages
- **Administration** ← Ce menu doit apparaître

## ✅ Menu Administration Corrigé
Le menu "Administration" devrait maintenant être visible et vous diriger vers `/admin`.

Si le problème persiste, vérifiez que :
1. Vous êtes bien connecté avec le bon compte admin
2. Le rôle est bien 'admin' dans le localStorage
3. Le cache du navigateur est vidé