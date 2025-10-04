import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user, isAuthenticated } = useApp();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');
  const [stats, setStats] = useState({
    totalUsers: 120,
    totalProducts: 45,
    totalOrders: 78,
    revenue: 12500
  });

  // Protéger la route admin
  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      navigate('/');
    }
  }, [isAuthenticated, user, navigate]);

  // Sections du dashboard
  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="admin-overview">
            <h2>Tableau de bord</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Utilisateurs</h3>
                <p className="stat-number">{stats.totalUsers}</p>
                <p className="stat-label">Total des utilisateurs</p>
              </div>
              <div className="stat-card">
                <h3>Produits</h3>
                <p className="stat-number">{stats.totalProducts}</p>
                <p className="stat-label">Produits en stock</p>
              </div>
              <div className="stat-card">
                <h3>Commandes</h3>
                <p className="stat-number">{stats.totalOrders}</p>
                <p className="stat-label">Commandes totales</p>
              </div>
              <div className="stat-card">
                <h3>Revenus</h3>
                <p className="stat-number">{stats.revenue.toLocaleString()}€</p>
                <p className="stat-label">Chiffre d'affaires</p>
              </div>
            </div>
            
            <div className="recent-activity">
              <h3>Activité récente</h3>
              <div className="activity-list">
                <div className="activity-item">
                  <span className="activity-time">Il y a 2 heures</span>
                  <span className="activity-text">Nouvelle commande #1234 - 120€</span>
                </div>
                <div className="activity-item">
                  <span className="activity-time">Il y a 5 heures</span>
                  <span className="activity-text">Nouvel utilisateur inscrit: Marie Dupont</span>
                </div>
                <div className="activity-item">
                  <span className="activity-time">Hier</span>
                  <span className="activity-text">Produit mis à jour: Chaise en bois</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'products':
        return (
          <div className="admin-products">
            <h2>Gestion des produits</h2>
            <button className="admin-button">Ajouter un produit</button>
            <div className="admin-table">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Image</th>
                    <th>Nom</th>
                    <th>Catégorie</th>
                    <th>Prix</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td><div className="product-thumbnail"></div></td>
                    <td>Canapé moderne</td>
                    <td>Salon</td>
                    <td>599€</td>
                    <td>12</td>
                    <td>
                      <button className="action-button edit">Modifier</button>
                      <button className="action-button delete">Supprimer</button>
                    </td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td><div className="product-thumbnail"></div></td>
                    <td>Table à manger</td>
                    <td>Salle à manger</td>
                    <td>349€</td>
                    <td>8</td>
                    <td>
                      <button className="action-button edit">Modifier</button>
                      <button className="action-button delete">Supprimer</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'users':
        return (
          <div className="admin-users">
            <h2>Gestion des utilisateurs</h2>
            <div className="admin-table">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nom</th>
                    <th>Email</th>
                    <th>Rôle</th>
                    <th>Date d'inscription</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>Jean Martin</td>
                    <td>jean.martin@example.com</td>
                    <td>Client</td>
                    <td>12/05/2023</td>
                    <td>
                      <button className="action-button edit">Modifier</button>
                      <button className="action-button delete">Supprimer</button>
                    </td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>Admin</td>
                    <td>admin@example.com</td>
                    <td>Admin</td>
                    <td>01/01/2023</td>
                    <td>
                      <button className="action-button edit">Modifier</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'orders':
        return (
          <div className="admin-orders">
            <h2>Gestion des commandes</h2>
            <div className="admin-table">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Client</th>
                    <th>Date</th>
                    <th>Montant</th>
                    <th>Statut</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>#1234</td>
                    <td>Marie Dupont</td>
                    <td>15/06/2023</td>
                    <td>120€</td>
                    <td><span className="status-badge delivered">Livré</span></td>
                    <td>
                      <button className="action-button view">Voir</button>
                    </td>
                  </tr>
                  <tr>
                    <td>#1235</td>
                    <td>Pierre Durand</td>
                    <td>14/06/2023</td>
                    <td>350€</td>
                    <td><span className="status-badge pending">En cours</span></td>
                    <td>
                      <button className="action-button view">Voir</button>
                      <button className="action-button edit">Modifier</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );
      default:
        return <div>Section non trouvée</div>;
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-sidebar">
        <div className="admin-logo">
          <h2>Admin Panel</h2>
        </div>
        <nav className="admin-nav">
          <button 
            className={`admin-nav-item ${activeSection === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveSection('overview')}
          >
            Tableau de bord
          </button>
          <button 
            className={`admin-nav-item ${activeSection === 'products' ? 'active' : ''}`}
            onClick={() => setActiveSection('products')}
          >
            Produits
          </button>
          <button 
            className={`admin-nav-item ${activeSection === 'users' ? 'active' : ''}`}
            onClick={() => setActiveSection('users')}
          >
            Utilisateurs
          </button>
          <button 
            className={`admin-nav-item ${activeSection === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveSection('orders')}
          >
            Commandes
          </button>
        </nav>
      </div>
      <div className="admin-content">
        {renderContent()}
      </div>
    </div>
  );
};

export default AdminDashboard;