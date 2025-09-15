class CacheService {
  constructor() {
    this.CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
  }

  // Sauvegarder avec timestamp
  set(key, data, customDuration = null) {
    try {
      const cacheData = {
        data,
        timestamp: Date.now(),
        duration: customDuration || this.CACHE_DURATION
      };
      localStorage.setItem(`cache_${key}`, JSON.stringify(cacheData));
    } catch (error) {
      console.error('Erreur cache set:', error);
    }
  }

  // Récupérer si pas expiré
  get(key) {
    try {
      const cached = localStorage.getItem(`cache_${key}`);
      if (!cached) return null;

      const cacheData = JSON.parse(cached);
      const now = Date.now();
      
      // Vérifier expiration
      if (now - cacheData.timestamp > cacheData.duration) {
        this.remove(key);
        return null;
      }

      return cacheData.data;
    } catch (error) {
      console.error('Erreur cache get:', error);
      return null;
    }
  }

  // Supprimer du cache
  remove(key) {
    try {
      localStorage.removeItem(`cache_${key}`);
    } catch (error) {
      console.error('Erreur cache remove:', error);
    }
  }

  // Nettoyer le cache expiré
  cleanup() {
    try {
      const keys = Object.keys(localStorage);
      const cacheKeys = keys.filter(key => key.startsWith('cache_'));
      
      cacheKeys.forEach(key => {
        const cached = localStorage.getItem(key);
        if (cached) {
          const cacheData = JSON.parse(cached);
          const now = Date.now();
          
          if (now - cacheData.timestamp > cacheData.duration) {
            localStorage.removeItem(key);
          }
        }
      });
    } catch (error) {
      console.error('Erreur cache cleanup:', error);
    }
  }

  // Vider tout le cache
  clear() {
    try {
      const keys = Object.keys(localStorage);
      const cacheKeys = keys.filter(key => key.startsWith('cache_'));
      cacheKeys.forEach(key => localStorage.removeItem(key));
    } catch (error) {
      console.error('Erreur cache clear:', error);
    }
  }
}

const cacheService = new CacheService();

// Nettoyer le cache au démarrage
cacheService.cleanup();

export default cacheService;