/**
 * Service API principal pour gérer les requêtes au backend
 */

// Récupération de l'URL de l'API depuis les variables d'environnement
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

/**
 * Fonction utilitaire pour gérer les requêtes HTTP
 * @param {string} endpoint - Point de terminaison de l'API
 * @param {Object} options - Options de la requête (méthode, corps, etc.)
 * @returns {Promise} - Promesse contenant la réponse
 */
const fetchApi = async (endpoint, options = {}) => {
  // Récupération du token depuis le localStorage
  const token = localStorage.getItem('token');
  
  // Configuration par défaut des headers
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  // Ajout du token d'authentification si disponible
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // Construction de l'URL complète
  const url = `${API_URL}/${endpoint}`;

  try {
    // Exécution de la requête
    const response = await fetch(url, {
      ...options,
      headers,
    });

    // Vérification si la réponse est au format JSON
    const contentType = response.headers.get('content-type');
    const isJson = contentType && contentType.includes('application/json');
    
    // Récupération des données (JSON ou texte)
    const data = isJson ? await response.json() : await response.text();

    // Si la réponse n'est pas OK, on lance une erreur
    if (!response.ok) {
      throw new Error(data.message || 'Une erreur est survenue');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

/**
 * Méthodes HTTP exposées
 */
const api = {
  // Méthode GET
  get: (endpoint, options = {}) => fetchApi(endpoint, { ...options, method: 'GET' }),
  
  // Méthode POST
  post: (endpoint, data, options = {}) => 
    fetchApi(endpoint, { 
      ...options, 
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  // Méthode PUT
  put: (endpoint, data, options = {}) => 
    fetchApi(endpoint, { 
      ...options, 
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  
  // Méthode PATCH
  patch: (endpoint, data, options = {}) => 
    fetchApi(endpoint, { 
      ...options, 
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  
  // Méthode DELETE
  delete: (endpoint, options = {}) => 
    fetchApi(endpoint, { 
      ...options, 
      method: 'DELETE',
    }),
};

export default api;