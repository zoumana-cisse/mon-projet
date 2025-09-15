import { createSlice } from '@reduxjs/toolkit';

// Charger les préférences depuis localStorage
const loadPreferencesFromStorage = () => {
  try {
    const savedPreferences = localStorage.getItem('userPreferences');
    if (savedPreferences) {
      return JSON.parse(savedPreferences);
    }
  } catch (error) {
    console.error('Erreur lors du chargement des préférences:', error);
  }
  return {
    language: 'fr',
    currency: 'XOF',
    theme: 'light',
    notifications: true,
    recentSearches: [],
    favoriteCategories: []
  };
};

// Sauvegarder les préférences dans localStorage
const savePreferencesToStorage = (state) => {
  try {
    localStorage.setItem('userPreferences', JSON.stringify(state));
  } catch (error) {
    console.error('Erreur lors de la sauvegarde des préférences:', error);
  }
};

const initialState = loadPreferencesFromStorage();

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState,
  reducers: {
    setLanguage: (state, action) => {
      state.language = action.payload;
      savePreferencesToStorage(state);
    },
    setCurrency: (state, action) => {
      state.currency = action.payload;
      savePreferencesToStorage(state);
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
      savePreferencesToStorage(state);
    },
    toggleNotifications: (state) => {
      state.notifications = !state.notifications;
      savePreferencesToStorage(state);
    },
    addRecentSearch: (state, action) => {
      const search = action.payload;
      state.recentSearches = [
        search,
        ...state.recentSearches.filter(s => s !== search)
      ].slice(0, 10); // Garder seulement les 10 dernières
      savePreferencesToStorage(state);
    },
    clearRecentSearches: (state) => {
      state.recentSearches = [];
      savePreferencesToStorage(state);
    },
    addFavoriteCategory: (state, action) => {
      const category = action.payload;
      if (!state.favoriteCategories.includes(category)) {
        state.favoriteCategories.push(category);
        savePreferencesToStorage(state);
      }
    },
    removeFavoriteCategory: (state, action) => {
      state.favoriteCategories = state.favoriteCategories.filter(
        cat => cat !== action.payload
      );
      savePreferencesToStorage(state);
    }
  }
});

export const {
  setLanguage,
  setCurrency,
  setTheme,
  toggleNotifications,
  addRecentSearch,
  clearRecentSearches,
  addFavoriteCategory,
  removeFavoriteCategory
} = preferencesSlice.actions;

export default preferencesSlice.reducer;