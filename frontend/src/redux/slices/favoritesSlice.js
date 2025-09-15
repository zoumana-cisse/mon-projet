import { createSlice } from '@reduxjs/toolkit';

// Charger les favoris depuis localStorage
const loadFavoritesFromStorage = () => {
  try {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      return JSON.parse(savedFavorites);
    }
  } catch (error) {
    console.error('Erreur lors du chargement des favoris:', error);
  }
  return [];
};

// Sauvegarder les favoris dans localStorage
const saveFavoritesToStorage = (favorites) => {
  try {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  } catch (error) {
    console.error('Erreur lors de la sauvegarde des favoris:', error);
  }
};

const initialState = {
  items: loadFavoritesFromStorage()
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addToFavorites: (state, action) => {
      const product = action.payload;
      const exists = state.items.find(item => item._id === product._id);
      if (!exists) {
        state.items.push(product);
        saveFavoritesToStorage(state.items);
      }
    },
    removeFromFavorites: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter(item => item._id !== productId);
      saveFavoritesToStorage(state.items);
    },
    clearFavorites: (state) => {
      state.items = [];
      saveFavoritesToStorage(state.items);
    },
    toggleFavorite: (state, action) => {
      const product = action.payload;
      const existingIndex = state.items.findIndex(item => item._id === product._id);
      
      if (existingIndex >= 0) {
        // Retirer des favoris
        state.items.splice(existingIndex, 1);
      } else {
        // Ajouter aux favoris
        state.items.push(product);
      }
      saveFavoritesToStorage(state.items);
    }
  }
});

export const {
  addToFavorites,
  removeFromFavorites,
  clearFavorites,
  toggleFavorite
} = favoritesSlice.actions;

// Selectors
export const selectFavorites = (state) => state.favorites.items;
export const selectIsFavorite = (state, productId) => 
  state.favorites.items.some(item => item._id === productId);

export default favoritesSlice.reducer;