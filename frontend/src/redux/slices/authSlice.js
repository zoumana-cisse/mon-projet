import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import authService from '../../services/authService';
import tokenService from '../../utils/tokenService';

// Actions asynchrones avec vérification d'autorisation
export const login = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      // Validation des credentials
      if (!credentials?.email || !credentials?.password) {
        return rejectWithValue({ message: 'Email et mot de passe requis' });
      }
      
      const response = await authService.login(credentials);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Erreur de connexion');
    }
  }
);

export const register = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      // Validation des données utilisateur
      if (!userData?.email || !userData?.password || !userData?.firstName || !userData?.lastName) {
        return rejectWithValue({ message: 'Tous les champs obligatoires doivent être remplis' });
      }
      
      const response = await authService.register(userData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Erreur d\'inscription');
    }
  }
);

export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await authService.logout();
      return null;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Erreur de déconnexion');
    }
  }
);

export const getProfile = createAsyncThunk(
  'auth/getProfile',
  async (_, { rejectWithValue, getState }) => {
    try {
      // Vérifier l'autorisation avant la requête
      const { auth } = getState();
      if (!auth.isAuthenticated || !tokenService.isTokenValid()) {
        return rejectWithValue({ message: 'Non autorisé' });
      }
      
      const response = await authService.getProfile();
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Erreur de récupération du profil');
    }
  }
);

export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (profileData, { rejectWithValue, getState }) => {
    try {
      // Vérifier l'autorisation
      const { auth } = getState();
      if (!auth.isAuthenticated || !tokenService.isTokenValid()) {
        return rejectWithValue({ message: 'Non autorisé' });
      }
      
      const response = await authService.updateProfile(profileData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Erreur de mise à jour du profil');
    }
  }
);

export const changePassword = createAsyncThunk(
  'auth/changePassword',
  async (passwordData, { rejectWithValue, getState }) => {
    try {
      // Vérifier l'autorisation
      const { auth } = getState();
      if (!auth.isAuthenticated || !tokenService.isTokenValid()) {
        return rejectWithValue({ message: 'Non autorisé' });
      }
      
      // Validation des mots de passe
      if (!passwordData?.currentPassword || !passwordData?.newPassword) {
        return rejectWithValue({ message: 'Mot de passe actuel et nouveau mot de passe requis' });
      }
      
      const response = await authService.changePassword(passwordData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Erreur de changement de mot de passe');
    }
  }
);

export const forgotPassword = createAsyncThunk(
  'auth/forgotPassword',
  async (email, { rejectWithValue }) => {
    try {
      const response = await authService.forgotPassword(email);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Erreur de demande de réinitialisation');
    }
  }
);

export const resetPassword = createAsyncThunk(
  'auth/resetPassword',
  async (resetData, { rejectWithValue }) => {
    try {
      const response = await authService.resetPassword(resetData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Erreur de réinitialisation');
    }
  }
);

// État initial sécurisé
const getInitialState = () => {
  const token = tokenService.getToken();
  const user = tokenService.getUser();
  const isAuthenticated = token && tokenService.isTokenValid();
  
  return {
    user: isAuthenticated ? user : null,
    token: isAuthenticated ? token : null,
    isAuthenticated: !!isAuthenticated,
    loading: false,
    error: null,
    success: null,
    profileLoading: false,
    profileError: null,
  };
};

const initialState = getInitialState();

// Slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
    },
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.success = null;
    },
    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      tokenService.clearAll();
    },
    setToken: (state, action) => {
      state.token = action.payload;
      tokenService.setToken(action.payload);
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      tokenService.setUser(state.user);
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.data.user;
        state.token = action.payload.data.token;
        state.success = action.payload.message;
        state.error = null;
        tokenService.setToken(action.payload.data.token);
        tokenService.setUser(action.payload.data.user);
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Register
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.data.user;
        state.token = action.payload.data.token;
        state.success = action.payload.message;
        state.error = null;
        tokenService.setToken(action.payload.data.token);
        tokenService.setUser(action.payload.data.user);
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Logout
      .addCase(logout.pending, (state) => {
        state.loading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.success = 'Déconnexion réussie';
        tokenService.clearAll();
      })
      .addCase(logout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Get Profile
      .addCase(getProfile.pending, (state) => {
        state.profileLoading = true;
        state.profileError = null;
      })
      .addCase(getProfile.fulfilled, (state, action) => {
        state.profileLoading = false;
        state.user = action.payload.data.user || action.payload.data; // Handle both possible response structures
      })
      .addCase(getProfile.rejected, (state, action) => {
        state.profileLoading = false;
        state.profileError = action.payload;
      })
      
      // Update Profile
      .addCase(updateProfile.pending, (state) => {
        state.profileLoading = true;
        state.profileError = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.profileLoading = false;
        state.user = action.payload.data.user;
        state.success = action.payload.message;
        tokenService.setUser(action.payload.data.user);
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.profileLoading = false;
        state.profileError = action.payload;
      })
      
      // Change Password
      .addCase(changePassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(changePassword.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Forgot Password
      .addCase(forgotPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Reset Password
      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// Actions
export const { setUser, updateUser, clearError, clearSuccess, clearAuth, setToken } = authSlice.actions;

// Selectors
export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectToken = (state) => state.auth.token;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectAuthLoading = (state) => state.auth.loading;
export const selectAuthError = (state) => state.auth.error;
export const selectAuthSuccess = (state) => state.auth.success;
export const selectProfileLoading = (state) => state.auth.profileLoading;
export const selectProfileError = (state) => state.auth.profileError;

export default authSlice.reducer;
