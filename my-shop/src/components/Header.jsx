import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';

import { useApp } from '../context/AppContext';
import './Header.css';
import logo from '../assets/logo.png'; // ton logo
import searchIcon from '../assets/recherche.png'; // à créer/importer
import userIcon from '../assets/person.png';     // à créer/importer
import cartIcon from '../assets/cart.png';     // à créer/importer
import favoriteIcon from '../assets/favoris.png';
// Icône pour le dashboard admin (vous pouvez remplacer par une icône réelle)
import adminIcon from '../assets/person.png';     // Utilisation temporaire de l'icône person


const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const { 
    cart, 
    favorites, 
    getCartItemCount, 
    isAuthenticated, 
    user, 
    login, 
    logout, 
    register 
  } = useApp();
  
  const userMenuRef = useRef(null);
  
  // Effet pour détecter le défilement
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Nettoyage de l'écouteur d'événement
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Fermer le menu utilisateur quand on clique ailleurs
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      {/* Mobile menu toggle */}
      <button
        className="mobile-menu-toggle"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        <span className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}></span>
      </button>

      {/* Logo */}
      <div className="logo">
        <img src={logo} alt="Logo" />
      </div>

      {/* Navigation */}
      <nav className="nav">
  <NavLink to="/" className="nav-link" end>
    Home
  </NavLink>
  <NavLink to="/shop" className="nav-link">
    Shop
  </NavLink>
  <NavLink to="/blog" className="nav-link">
    Blog
  </NavLink>
  <NavLink to="/contact" className="nav-link">
    Contact
  </NavLink>
</nav>

      {/* Icons */}
      <div className="icons">
        {/* Search */}
        <button className="icon-btn" onClick={() => setIsSearchOpen(true)}>
          <img src={searchIcon} alt="Search" />
        </button>

        {/* User */}
        <div className="user-menu-container" ref={userMenuRef}>
          <button className="icon-btn" onClick={() => setUserMenuOpen(!userMenuOpen)}>
            <img src={userIcon} alt="User" />
          </button>
          
          {userMenuOpen && (
            <div className="user-dropdown">
              {isAuthenticated ? (
                <>
                  <div className="user-info">
                    <p>Bonjour, {user?.name || 'Utilisateur'}</p>
                  </div>
                  <Link to="/profile" className="dropdown-item" onClick={() => setUserMenuOpen(false)}>
                    Mon profil
                  </Link>
                  <Link to="/orders" className="dropdown-item" onClick={() => setUserMenuOpen(false)}>
                    Mes commandes
                  </Link>
                  {user?.role === 'admin' && (
                    <Link to="/admin" className="dropdown-item" onClick={() => setUserMenuOpen(false)}>
                      Dashboard Admin
                    </Link>
                  )}
                  <button 
                    className="dropdown-item logout-btn" 
                    onClick={() => {
                      logout();
                      setUserMenuOpen(false);
                    }}
                  >
                    Déconnexion
                  </button>
                </>
              ) : (
                <>
                  <button 
                    className="dropdown-item" 
                    onClick={() => {
                      setShowLoginModal(true);
                      setUserMenuOpen(false);
                    }}
                  >
                    Connexion
                  </button>
                  <button 
                    className="dropdown-item" 
                    onClick={() => {
                      setShowRegisterModal(true);
                      setUserMenuOpen(false);
                    }}
                  >
                    Inscription
                  </button>
                </>
              )}
            </div>
          )}
        </div>
        
        {/* Admin Icon - Only visible for admin users */}
        {isAuthenticated && user?.role === 'admin' && (
          <Link to="/admin" className="icon-btn admin-icon">
            <img src={adminIcon} alt="Admin Dashboard" />
          </Link>
        )}

        {/* Cart */}
        <Link to="/cart" className="icon-btn">
          <img src={cartIcon} alt="Cart" />
          {cart.length > 0 && <span className="cart-count">{getCartItemCount()}</span>}
        </Link>
        {/* Favorite */}
        <Link to="/shop" className="icon-btn">
          <img src={favoriteIcon} alt="Favorite" />
          {favorites.length > 0 && <span className="favorite-count">{favorites.length}</span>}
        </Link>

      </div>

      {/* Search overlay */}
      {isSearchOpen && (
        <div className="search-overlay">
          <div className="search-container">
            <form>
              <input
                type="text"
                className="search-input"
                placeholder="Rechercher..."
                autoFocus
              />
              <button type="submit" className="search-btn">
                Rechercher
              </button>
            </form>
            <button
              className="close-search"
              onClick={() => setIsSearchOpen(false)}
            >
              &times;
            </button>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLoginModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Connexion</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              const email = e.target.email.value;
              const password = e.target.password.value;
              login({ email, password });
              setShowLoginModal(false);
            }}>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="password">Mot de passe</label>
                <input type="password" id="password" name="password" required />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn-primary">Se connecter</button>
                <button type="button" className="btn-secondary" onClick={() => setShowLoginModal(false)}>Annuler</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegisterModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Inscription</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              const name = e.target.name.value;
              const email = e.target.email.value;
              const password = e.target.password.value;
              const passwordConfirm = e.target.passwordConfirm.value;
              
              if (password !== passwordConfirm) {
                alert("Les mots de passe ne correspondent pas");
                return;
              }
              
              register({ name, email, password, passwordConfirm });
              setShowRegisterModal(false);
            }}>
              <div className="form-group">
                <label htmlFor="name">Nom</label>
                <input type="text" id="name" name="name" required />
              </div>
              <div className="form-group">
                <label htmlFor="register-email">Email</label>
                <input type="email" id="register-email" name="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="register-password">Mot de passe</label>
                <input type="password" id="register-password" name="password" required />
              </div>
              <div className="form-group">
                <label htmlFor="passwordConfirm">Confirmer le mot de passe</label>
                <input type="password" id="passwordConfirm" name="passwordConfirm" required />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn-primary">S'inscrire</button>
                <button type="button" className="btn-secondary" onClick={() => setShowRegisterModal(false)}>Annuler</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
