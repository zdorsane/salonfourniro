/**
 * Service d'authentification pour gérer les opérations liées aux utilisateurs
 */
import api from './api';

// Endpoints pour l'authentification
const AUTH_ENDPOINTS = {
  LOGIN: 'users/login',
  REGISTER: 'users/signup',
  LOGOUT: 'users/logout',
  CURRENT_USER: 'users/me',
  FORGOT_PASSWORD: 'users/forgotPassword',
  RESET_PASSWORD: 'users/resetPassword',
};

/**
 * Service d'authentification
 */
const authService = {
  /**
   * Connexion utilisateur
   * @param {Object} credentials - Email et mot de passe
   * @returns {Promise} - Promesse contenant les données utilisateur et le token
   */
  login: async (credentials) => {
    try {
      const response = await api.post(AUTH_ENDPOINTS.LOGIN, credentials);
      
      // Stockage du token dans le localStorage
      if (response.token) {
        localStorage.setItem('token', response.token);
      }
      
      return response;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  /**
   * Inscription utilisateur
   * @param {Object} userData - Données utilisateur (nom, email, mot de passe, etc.)
   * @returns {Promise} - Promesse contenant les données utilisateur et le token
   */
  register: async (userData) => {
    try {
      const response = await api.post(AUTH_ENDPOINTS.REGISTER, userData);
      
      // Stockage du token dans le localStorage
      if (response.token) {
        localStorage.setItem('token', response.token);
      }
      
      return response;
    } catch (error) {
      console.error('Register error:', error);
      throw error;
    }
  },

  /**
   * Déconnexion utilisateur
   * @returns {Promise} - Promesse indiquant le succès de la déconnexion
   */
  logout: async () => {
    try {
      // Appel au backend pour invalider le token
      await api.get(AUTH_ENDPOINTS.LOGOUT);
      
      // Suppression du token du localStorage
      localStorage.removeItem('token');
      
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      
      // Même en cas d'erreur, on supprime le token local
      localStorage.removeItem('token');
      
      throw error;
    }
  },

  /**
   * Récupération des informations de l'utilisateur courant
   * @returns {Promise} - Promesse contenant les données utilisateur
   */
  getCurrentUser: async () => {
    try {
      return await api.get(AUTH_ENDPOINTS.CURRENT_USER);
    } catch (error) {
      console.error('Get current user error:', error);
      throw error;
    }
  },

  /**
   * Demande de réinitialisation de mot de passe
   * @param {Object} data - Email de l'utilisateur
   * @returns {Promise} - Promesse indiquant le succès de la demande
   */
  forgotPassword: async (data) => {
    try {
      return await api.post(AUTH_ENDPOINTS.FORGOT_PASSWORD, data);
    } catch (error) {
      console.error('Forgot password error:', error);
      throw error;
    }
  },

  /**
   * Réinitialisation du mot de passe
   * @param {string} token - Token de réinitialisation
   * @param {Object} data - Nouveau mot de passe
   * @returns {Promise} - Promesse indiquant le succès de la réinitialisation
   */
  resetPassword: async (token, data) => {
    try {
      return await api.post(`${AUTH_ENDPOINTS.RESET_PASSWORD}/${token}`, data);
    } catch (error) {
      console.error('Reset password error:', error);
      throw error;
    }
  },

  /**
   * Vérification si l'utilisateur est connecté
   * @returns {boolean} - True si l'utilisateur est connecté
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};

export default authService;