// Utilitaire pour gérer le stockage persistant des données importantes

const PERSISTENT_KEYS = ['chats', 'orders', 'sellerProducts', 'orderNotifications'];

export const savePersistentData = () => {
  const data = {};
  PERSISTENT_KEYS.forEach(key => {
    const value = localStorage.getItem(key);
    if (value) {
      data[key] = value;
    }
  });
  return data;
};

export const restorePersistentData = (data) => {
  Object.keys(data).forEach(key => {
    if (PERSISTENT_KEYS.includes(key)) {
      localStorage.setItem(key, data[key]);
    }
  });
};

export const clearOnlyAuthData = () => {
  // Sauvegarder les données importantes
  const persistentData = savePersistentData();
  
  // Vider tout le localStorage
  localStorage.clear();
  sessionStorage.clear();
  
  // Restaurer les données importantes
  restorePersistentData(persistentData);
};

export default {
  savePersistentData,
  restorePersistentData,
  clearOnlyAuthData
};