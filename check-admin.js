// Script simple pour vérifier l'utilisateur admin
console.log('=== VÉRIFICATION ADMIN ===');

// Vérifier le localStorage
const user = JSON.parse(localStorage.getItem('user') || '{}');
const token = localStorage.getItem('token');

console.log('Utilisateur connecté:', user);
console.log('Email:', user.email);
console.log('Rôle:', user.role);
console.log('Token présent:', !!token);

// Vérifier si c'est bien l'admin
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
  }
} else {
  console.log('❌ Ce n\'est pas le compte admin');
  console.log('Connectez-vous avec admin@africa-export.com');
}

console.log('=== FIN VÉRIFICATION ===');