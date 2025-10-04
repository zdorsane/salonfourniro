import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductComparison.css';
import Footer from '../components/Footer';

// Import des images
import pr1 from '../assets/pr1.jpg';
import pr2 from '../assets/pr2.jpg';
import pr3 from '../assets/pr3.jpg';
import pr4 from '../assets/pr4.jpg';
import pr5 from '../assets/pr5.jpg';
import pr6 from '../assets/pr6.jpg';

const ProductComparison = () => {
  const navigate = useNavigate();
  const [compareProducts, setCompareProducts] = useState([]);

  // Données des produits pour la comparaison
  const allProducts = [
    {
      id: 1,
      name: "ASGAARD SOFA",
      price: "Rs. 250,000.00",
      image: pr1,
      specifications: {
        "Dimensions": "Height: 110cm x Width: 75cm x Depth: 50cm",
        "Materials": "100% Solid Wood",
        "Color": "Natural Wood",
        "Weight": "15kg",
        "Warranty": "2 Years",
        "Assembly": "Required",
        "Origin": "Made in Italy"
      },
      features: ["High Quality", "Eco-Friendly", "Modern Design", "Comfortable"]
    },
    {
      id: 2,
      name: "Syltherine",
      price: "Rs. 2,500,000",
      image: pr2,
      specifications: {
        "Dimensions": "Height: 95cm x Width: 80cm x Depth: 45cm",
        "Materials": "Premium Leather",
        "Color": "Brown",
        "Weight": "12kg",
        "Warranty": "3 Years",
        "Assembly": "Not Required",
        "Origin": "Made in Germany"
      },
      features: ["Luxury", "Premium Materials", "Classic Design", "Durable"]
    },
    {
      id: 3,
      name: "Leviosa",
      price: "Rs. 2,500,000",
      image: pr3,
      specifications: {
        "Dimensions": "Height: 85cm x Width: 70cm x Depth: 40cm",
        "Materials": "Fabric & Wood",
        "Color": "Gray",
        "Weight": "10kg",
        "Warranty": "2 Years",
        "Assembly": "Required",
        "Origin": "Made in France"
      },
      features: ["Comfortable", "Stylish", "Easy Maintenance", "Affordable"]
    }
  ];

  useEffect(() => {
    // Charger les produits à comparer depuis le localStorage ou l'état global
    const savedCompare = localStorage.getItem('compareProducts');
    if (savedCompare) {
      const productIds = JSON.parse(savedCompare);
      const productsToCompare = allProducts.filter(product => 
        productIds.includes(product.id)
      );
      setCompareProducts(productsToCompare);
    }
  }, []);

  const removeFromComparison = (productId) => {
    const updatedProducts = compareProducts.filter(product => product.id !== productId);
    setCompareProducts(updatedProducts);
    
    // Mettre à jour le localStorage
    const productIds = updatedProducts.map(p => p.id);
    localStorage.setItem('compareProducts', JSON.stringify(productIds));
  };

  const addToCart = (product) => {
    console.log(`Ajout de ${product.name} au panier`);
    // Logique d'ajout au panier
  };

  const getSpecValue = (product, specKey) => {
    return product.specifications[specKey] || 'N/A';
  };

  const getFeatureValue = (product, featureIndex) => {
    return product.features[featureIndex] || 'N/A';
  };

  if (compareProducts.length === 0) {
    return (
      <>
        <div className="comparison-empty">
          <div className="empty-container">
            <h2>Aucun produit à comparer</h2>
            <p>Ajoutez des produits à votre liste de comparaison pour les comparer côte à côte.</p>
            <button 
              className="btn-shop-now"
              onClick={() => navigate('/shop')}
            >
              Aller au Shop
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      {/* Header de comparaison */}
      <div className="comparison-header">
        <div className="container">
          <h1>Product Comparison</h1>
          <p>Comparez {compareProducts.length} produit(s)</p>
        </div>
      </div>

      <div className="comparison-container">
        <div className="comparison-table">
          {/* En-tête avec les produits */}
          <div className="comparison-row header-row">
            <div className="comparison-cell product-info-header">
              <h3>Produits</h3>
            </div>
            {compareProducts.map((product) => (
              <div key={product.id} className="comparison-cell product-cell">
                <div className="product-card">
                  <button 
                    className="remove-btn"
                    onClick={() => removeFromComparison(product.id)}
                  >
                    ✕
                  </button>
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <h4 className="product-name">{product.name}</h4>
                  <p className="product-price">{product.price}</p>
                  <button 
                    className="btn-add-to-cart"
                    onClick={() => addToCart(product)}
                  >
                    🛒 Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Spécifications */}
          <div className="specifications-section">
            <h3 className="section-title">Spécifications</h3>
            
            {Object.keys(compareProducts[0]?.specifications || {}).map((specKey) => (
              <div key={specKey} className="comparison-row">
                <div className="comparison-cell spec-label">
                  {specKey}
                </div>
                {compareProducts.map((product) => (
                  <div key={`${product.id}-${specKey}`} className="comparison-cell spec-value">
                    {getSpecValue(product, specKey)}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Caractéristiques */}
          <div className="features-section">
            <h3 className="section-title">Caractéristiques</h3>
            
            {[0, 1, 2, 3].map((featureIndex) => (
              <div key={featureIndex} className="comparison-row">
                <div className="comparison-cell spec-label">
                  Caractéristique {featureIndex + 1}
                </div>
                {compareProducts.map((product) => (
                  <div key={`${product.id}-feature-${featureIndex}`} className="comparison-cell spec-value">
                    {getFeatureValue(product, featureIndex)}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="actions-section">
            <h3 className="section-title">Actions</h3>
            <div className="comparison-row">
              <div className="comparison-cell spec-label">
                Actions
              </div>
              {compareProducts.map((product) => (
                <div key={`${product.id}-actions`} className="comparison-cell spec-value">
                  <div className="action-buttons">
                    <button 
                      className="btn-view-details"
                      onClick={() => navigate(`/product/${product.id}`)}
                    >
                      Voir Détails
                    </button>
                    <button 
                      className="btn-add-to-cart"
                      onClick={() => addToCart(product)}
                    >
                      🛒 Ajouter au Panier
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ProductComparison;
