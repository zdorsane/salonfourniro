import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // État d'authentification
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // États pour les fonctionnalités existantes
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [compare, setCompare] = useState([]);

  // Charger les données depuis localStorage et vérifier l'authentification au démarrage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    const savedCart = localStorage.getItem('cart');
    const savedCompare = localStorage.getItem('compare');

    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
    if (savedCompare) {
      setCompare(JSON.parse(savedCompare));
    }
    
    // Vérifier si l'utilisateur est connecté
    const checkAuthStatus = async () => {
      try {
        if (authService.isAuthenticated()) {
          const userData = await authService.getCurrentUser();
          setUser(userData.data);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Erreur lors de la vérification de l\'authentification:', error);
        // En cas d'erreur, on déconnecte l'utilisateur
        authService.logout();
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };
    
    checkAuthStatus();
  }, []);

  // Sauvegarder dans localStorage à chaque changement
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('compare', JSON.stringify(compare));
  }, [compare]);

  // Fonctions pour les favoris
  const addToFavorites = (product) => {
    const isAlreadyFavorite = favorites.some(item => item.id === product.id);
    if (!isAlreadyFavorite) {
      setFavorites([...favorites, product]);
      return true; // Ajouté avec succès
    }
    return false; // Déjà en favoris
  };

  const removeFromFavorites = (productId) => {
    setFavorites(favorites.filter(item => item.id !== productId));
  };

  const isFavorite = (productId) => {
    return favorites.some(item => item.id === productId);
  };

  // Fonctions pour le panier
  const addToCart = (product, quantity = 1) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item => 
        item.id === productId 
          ? { ...item, quantity }
          : item
      ));
    }
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Fonctions pour la comparaison
  
  // Fonctions d'authentification
  const login = async (credentials) => {
    try {
      setLoading(true);
      const response = await authService.login(credentials);
      setUser(response.data.user);
      setIsAuthenticated(true);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur de connexion:', error);
      return { success: false, error: error.message || 'Échec de la connexion' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      const response = await authService.register(userData);
      setUser(response.data.user);
      setIsAuthenticated(true);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur d\'inscription:', error);
      return { success: false, error: error.message || 'Échec de l\'inscription' };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      await authService.logout();
      setUser(null);
      setIsAuthenticated(false);
      return { success: true };
    } catch (error) {
      console.error('Erreur de déconnexion:', error);
      return { success: false, error: error.message || 'Échec de la déconnexion' };
    } finally {
      setLoading(false);
    }
  };
  const addToCompare = (product) => {
    if (compare.length >= 3) {
      alert('Vous ne pouvez comparer que 3 produits maximum');
      return false;
    }
    
    const isAlreadyCompared = compare.some(item => item.id === product.id);
    if (!isAlreadyCompared) {
      setCompare([...compare, product]);
      return true;
    }
    return false;
  };

  const removeFromCompare = (productId) => {
    setCompare(compare.filter(item => item.id !== productId));
  };

  const isCompared = (productId) => {
    return compare.some(item => item.id === productId);
  };

  // Fonction de partage
  const shareProduct = (product) => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href
      });
    } else {
      // Fallback pour les navigateurs qui ne supportent pas l'API Share
      const shareUrl = `${window.location.origin}/product/${product.id}`;
      navigator.clipboard.writeText(shareUrl).then(() => {
        alert('Lien copié dans le presse-papiers !');
      });
    }
  };

  const value = {
    // État d'authentification
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    
    // Favoris
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    
    // Panier
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    getCartItemCount,
    
    // Comparaison
    compare,
    addToCompare,
    removeFromCompare,
    isCompared,
    
    // Partage
    shareProduct
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

