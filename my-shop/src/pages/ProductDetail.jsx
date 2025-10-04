import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetail.css';
import Footer from '../components/Footer';

// Import des images
import pr1 from '../assets/pr1.jpg';
import pr2 from '../assets/pr2.jpg';
import pr3 from '../assets/pr3.jpg';
import pr4 from '../assets/pr4.jpg';
import pr5 from '../assets/pr5.jpg';
import pr6 from '../assets/pr6.jpg';
import pr7 from '../assets/pr7.jpg';
import pr8 from '../assets/pr8.jpg';
import cover from '../assets/cover.png';

// Import des icônes features
import l1 from '../assets/l1.png';
import l2 from '../assets/l2.png';
import l3 from '../assets/l3.png';
import l4 from '../assets/l4.png';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [selectedColor, setSelectedColor] = useState('#816DFA');
  const [cartItems, setCartItems] = useState([]);
  const [compareItems, setCompareItems] = useState([]);

  // Données des produits avec descriptions uniques
  const allProducts = {
    1: {
      id: 1,
      name: "ASGAARD SOFA",
      price: "Rs. 250,000.00",
      description: "Premium comfort meets modern design in this luxurious sofa. Crafted with the finest materials and attention to detail.",
      images: [pr1, pr2, pr3, pr4],
      features: [
        "Premium comfort meets modern design in this luxurious sofa. Crafted with the finest materials and attention to detail.",
        "The ASGAARD SOFA features a sophisticated design that seamlessly blends contemporary aesthetics with timeless elegance.",
        "Built to last with high-quality materials and expert craftsmanship, ensuring years of comfort and style."
      ],
      specifications: {
        "Dimensions": "Height: 110cm x Width: 75cm x Depth: 50cm",
        "Materials": "100% Solid Wood",
        "Color": "Natural Wood",
        "Weight": "15kg"
      },
      additionalInfo: {
        "Brand": "FurniShop",
        "Model": "ASGAARD-2024",
        "Warranty": "2 Years",
        "Assembly": "Required",
        "Care Instructions": "Wipe with dry cloth",
        "Origin": "Made in Italy"
      }
    },
    2: {
      id: 2,
      name: "Syltherine",
      price: "Rs. 2,500,000.00",
      description: "Elegant and sophisticated, this piece brings timeless beauty to any living space with its classic design.",
      images: [pr2, pr1, pr3, pr4],
      features: [
        "Elegant and sophisticated, this piece brings timeless beauty to any living space with its classic design.",
        "The Syltherine collection represents the perfect fusion of traditional craftsmanship and modern functionality.",
        "Each piece is carefully selected for its exceptional quality and ability to enhance any interior space."
      ],
      specifications: {
        "Dimensions": "Height: 95cm x Width: 80cm x Depth: 45cm",
        "Materials": "Premium Leather",
        "Color": "Brown",
        "Weight": "12kg"
      },
      additionalInfo: {
        "Brand": "FurniShop",
        "Model": "SYLTHERINE-2024",
        "Warranty": "3 Years",
        "Assembly": "Not Required",
        "Care Instructions": "Leather conditioner recommended",
        "Origin": "Made in Germany"
      }
    }
  };

  const product = allProducts[id] || allProducts[1];

  // Produits similaires
  const relatedProducts = [
    { id: 2, name: "Syltherine", price: "Rs. 2,500,000", image: pr5, oldPrice: "Rs. 3,500,000", tag: "-30%" },
    { id: 3, name: "Leviosa", price: "Rs. 2,500,000", image: pr6, oldPrice: "", tag: "" },
    { id: 4, name: "Lolito", price: "Rs. 7,000,000", image: pr7, oldPrice: "Rs. 14,000,000", tag: "-50%" },
    { id: 5, name: "Respira", price: "Rs. 500,000", image: pr8, oldPrice: "", tag: "New" }
  ];

  // Avis du produit
  const reviews = [
    {
      id: 1,
      name: "John Doe",
      rating: 5,
      date: "2024-01-15",
      comment: "Excellent quality sofa! Very comfortable and looks great in my living room."
    },
    {
      id: 2,
      name: "Jane Smith",
      rating: 4,
      date: "2024-01-10",
      comment: "Good product, fast delivery. The color is exactly as shown in the pictures."
    }
  ];

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      color: selectedColor,
      image: product.images[0]
    };
    
    setCartItems([...cartItems, cartItem]);
    console.log(`Ajout de ${quantity} ${product.name} au panier`);
    
    // Animation de confirmation
    const button = document.querySelector('.btn-add-cart');
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
      button.style.transform = 'scale(1)';
    }, 150);
  };

  const handleCompare = () => {
    // Sauvegarder le produit dans localStorage pour la comparaison
    const existingCompare = JSON.parse(localStorage.getItem('compareProducts') || '[]');
    
    if (!existingCompare.includes(product.id)) {
      if (existingCompare.length < 3) {
        const updatedCompare = [...existingCompare, product.id];
        localStorage.setItem('compareProducts', JSON.stringify(updatedCompare));
        console.log(`Ajout de ${product.name} à la comparaison`);
        
        // Rediriger vers la page de comparaison
        navigate('/compare');
      } else {
        alert('Vous ne pouvez comparer que 3 produits maximum');
      }
    } else {
      // Si le produit est déjà dans la comparaison, aller directement à la page
      navigate('/compare');
    }
  };

  const handleRelatedProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'description':
        return (
          <div className="description-content">
            {product.features.map((feature, index) => (
              <p key={index} className="feature-text">{feature}</p>
            ))}
          </div>
        );
      
      case 'additional':
        return (
          <div className="additional-info-content">
            <div className="info-grid">
              {Object.entries(product.additionalInfo).map(([key, value]) => (
                <div key={key} className="info-item">
                  <span className="info-label">{key}:</span>
                  <span className="info-value">{value}</span>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'reviews':
        return (
          <div className="reviews-content">
            <div className="reviews-summary">
              <div className="rating-overview">
                <div className="average-rating">
                  <span className="rating-number">4.5</span>
                  <div className="stars">★★★★★</div>
                  <span className="rating-count">({reviews.length} reviews)</span>
                </div>
              </div>
            </div>
            
            <div className="reviews-list">
              {reviews.map((review) => (
                <div key={review.id} className="review-item">
                  <div className="review-header">
                    <div className="reviewer-info">
                      <span className="reviewer-name">{review.name}</span>
                      <div className="review-rating">
                        {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                      </div>
                    </div>
                    <span className="review-date">{review.date}</span>
                  </div>
                  <p className="review-comment">{review.comment}</p>
                </div>
              ))}
            </div>
            
            <div className="add-review">
              <h4>Add a Review</h4>
              <form className="review-form">
                <div className="form-group">
                  <label>Your Rating</label>
                  <div className="rating-input">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} className="star-input">★</span>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label>Your Review</label>
                  <textarea placeholder="Write your review here..."></textarea>
                </div>
                <button type="submit" className="btn-submit-review">Submit Review</button>
              </form>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span>Home</span>
        <span className="separator">&gt;</span>
        <span>Shop</span>
        <span className="separator">&gt;</span>
        <span className="current">{product.name}</span>
      </div>

      <div className="product-detail-container">
        {/* Section principale du produit */}
        <div className="product-main">
          {/* Galerie d'images */}
          <div className="product-gallery">
            <div className="thumbnail-images">
              {product.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                />
              ))}
            </div>
            <div className="main-image">
              <img src={product.images[selectedImage]} alt={product.name} />
            </div>
          </div>

          {/* Informations du produit */}
          <div className="product-info">
            <h1 className="product-title">{product.name}</h1>
            <p className="product-price">{product.price}</p>
            <div className="product-rating">
              <div className="stars">★★★★★</div>
              <span className="rating-text">(22)</span>
            </div>
            <p className="product-description">{product.description}</p>
            
            {/* Sélecteur de couleur */}
            <div className="color-selector">
              <span className="label">Color:</span>
              <div className="color-options">
                <div 
                  className={`color-option ${selectedColor === '#816DFA' ? 'active' : ''}`}
                  style={{backgroundColor: '#816DFA'}}
                  onClick={() => setSelectedColor('#816DFA')}
                ></div>
                <div 
                  className={`color-option ${selectedColor === '#000000' ? 'active' : ''}`}
                  style={{backgroundColor: '#000000'}}
                  onClick={() => setSelectedColor('#000000')}
                ></div>
                <div 
                  className={`color-option ${selectedColor === '#B88E2F' ? 'active' : ''}`}
                  style={{backgroundColor: '#B88E2F'}}
                  onClick={() => setSelectedColor('#B88E2F')}
                ></div>
              </div>
            </div>

            {/* Sélecteur de quantité */}
            <div className="quantity-selector">
              <span className="label">Quantity:</span>
              <div className="quantity-controls">
                <button onClick={() => handleQuantityChange(-1)}>-</button>
                <span className="quantity">{quantity}</span>
                <button onClick={() => handleQuantityChange(1)}>+</button>
              </div>
            </div>

            {/* Boutons d'action */}
            <div className="product-actions">
              <button className="btn-add-cart" onClick={handleAddToCart}>
                🛒 Add To Cart
              </button>
              <button className="btn-compare" onClick={handleCompare}>
                + Compare
              </button>
            </div>

            {/* Informations supplémentaires */}
            <div className="product-meta">
              <div className="meta-item">
                <span className="meta-label">SKU</span>
                <span className="meta-value">: SS001</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Category</span>
                <span className="meta-value">: Sofas</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Tags</span>
                <span className="meta-value">: Sofa, Chair, Home, Shop</span>
              </div>
            </div>

            {/* Partage social */}
            <div className="social-share">
              <span className="share-label">Share</span>
              <div className="share-icons">
                <span className="share-icon">📘</span>
                <span className="share-icon">🐦</span>
                <span className="share-icon">📷</span>
                <span className="share-icon">💬</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section des détails avec onglets */}
        <div className="product-details-section">
          <div className="details-tabs">
            <button 
              className={`tab ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button 
              className={`tab ${activeTab === 'additional' ? 'active' : ''}`}
              onClick={() => setActiveTab('additional')}
            >
              Additional Information
            </button>
            <button 
              className={`tab ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews ({reviews.length})
            </button>
          </div>
          
          <div className="tab-content">
            {renderTabContent()}
          </div>
        </div>

        {/* Section des spécifications */}
        <div className="specifications-section">
          <h3>Specifications</h3>
          <div className="specs-grid">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="spec-item">
                <span className="spec-label">{key}:</span>
                <span className="spec-value">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section des produits similaires */}
      <div className="related-products">
        <h2>Related Products</h2>
        <div className="products-grid">
          {relatedProducts.map((relatedProduct) => (
            <div 
              key={relatedProduct.id} 
              className="related-product-card"
              onClick={() => handleRelatedProductClick(relatedProduct.id)}
            >
              <div className="imgWrapper">
                <img src={relatedProduct.image} alt={relatedProduct.name} className="productImg" />
                <img src={cover} alt="cover" className="coverImg" />
                {relatedProduct.tag && <span className="tag">{relatedProduct.tag}</span>}
              </div>
              <h3>{relatedProduct.name}</h3>
              <p className="price">{relatedProduct.price}</p>
              {relatedProduct.oldPrice && <p className="oldPrice">{relatedProduct.oldPrice}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* Bande features */}
      <section className="shopFeatures">
        <div className="featureCard">
          <img src={l1} alt="High Quality" />
          <div>
            <h4>High Quality</h4>
            <p>crafted from top materials</p>
          </div>
        </div>

        <div className="featureCard">
          <img src={l2} alt="Warranty Protection" />
          <div>
            <h4>Warranty Protection</h4>
            <p>Over 2 years</p>
          </div>
        </div>

        <div className="featureCard">
          <img src={l3} alt="Free Shipping" />
          <div>
            <h4>Free Shipping</h4>
            <p>Order over 150 $</p>
          </div>
        </div>

        <div className="featureCard">
          <img src={l4} alt="24 / 7 Support" />
          <div>
            <h4>24 / 7 Support</h4>
            <p>Dedicated support</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ProductDetail;