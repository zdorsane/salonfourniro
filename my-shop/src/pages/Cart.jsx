import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Cart.css';
import Footer from '../components/Footer';

// Import des images
import pr1 from '../assets/pr1.jpg';
import pr2 from '../assets/pr2.jpg';
import pr3 from '../assets/pr3.jpg';

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "ASGAARD SOFA",
      price: 250000,
      originalPrice: 300000,
      quantity: 1,
      image: pr1,
      color: "Purple",
      size: "Medium"
    },
    {
      id: 2,
      name: "Syltherine",
      price: 2500000,
      originalPrice: 3500000,
      quantity: 2,
      image: pr2,
      color: "Brown",
      size: "Large"
    },
    {
      id: 3,
      name: "Leviosa",
      price: 2500000,
      originalPrice: 0,
      quantity: 1,
      image: pr3,
      color: "Gray",
      size: "Small"
    }
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateDiscount = () => {
    return cartItems.reduce((total, item) => {
      if (item.originalPrice > item.price) {
        return total + ((item.originalPrice - item.price) * item.quantity);
      }
      return total;
    }, 0);
  };

  const calculateTotal = () => {
    return calculateSubtotal() - calculateDiscount();
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  const handleContinueShopping = () => {
    navigate('/shop');
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span>Home</span>
        <span className="separator">&gt;</span>
        <span className="current">Cart</span>
      </div>

      <div className="cart-container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-content">
              <h2>Your cart is empty</h2>
              <p>Looks like you haven't added any items to your cart yet.</p>
              <button className="btn-continue-shopping" onClick={handleContinueShopping}>
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <div className="cart-content">
            {/* Cart Items */}
            <div className="cart-items">
              <div className="cart-items-header">
                <h2>Cart Items</h2>
                <span className="item-count">{cartItems.length} item(s)</span>
              </div>

              <div className="items-list">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="item-image">
                      <img src={item.image} alt={item.name} />
                    </div>

                    <div className="item-details">
                      <h3 className="item-name">{item.name}</h3>
                      <div className="item-attributes">
                        <span className="attribute">
                          <strong>Color:</strong> {item.color}
                        </span>
                        <span className="attribute">
                          <strong>Size:</strong> {item.size}
                        </span>
                      </div>
                      <div className="item-prices">
                        <span className="current-price">{formatPrice(item.price)}</span>
                        {item.originalPrice > item.price && (
                          <span className="original-price">{formatPrice(item.originalPrice)}</span>
                        )}
                      </div>
                    </div>

                    <div className="item-quantity">
                      <label>Quantity:</label>
                      <div className="quantity-controls">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                          +
                        </button>
                      </div>
                    </div>

                    <div className="item-total">
                      <span className="total-label">Total:</span>
                      <span className="total-price">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>

                    <button 
                      className="remove-item"
                      onClick={() => removeItem(item.id)}
                      title="Remove item"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Cart Summary */}
            <div className="cart-summary">
              <div className="summary-card">
                <h3>Cart Summary</h3>
                
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>{formatPrice(calculateSubtotal())}</span>
                </div>
                
                {calculateDiscount() > 0 && (
                  <div className="summary-row discount">
                    <span>Discount:</span>
                    <span>-{formatPrice(calculateDiscount())}</span>
                  </div>
                )}
                
                <div className="summary-row">
                  <span>Shipping:</span>
                  <span>Free</span>
                </div>
                
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>{formatPrice(calculateTotal())}</span>
                </div>

                <div className="summary-actions">
                  <button className="btn-checkout" onClick={handleCheckout}>
                    Proceed to Checkout
                  </button>
                  <button className="btn-continue" onClick={handleContinueShopping}>
                    Continue Shopping
                  </button>
                </div>

                <div className="payment-methods">
                  <p>We accept:</p>
                  <div className="payment-icons">
                    <span className="payment-icon">💳</span>
                    <span className="payment-icon">🏦</span>
                    <span className="payment-icon">📱</span>
                    <span className="payment-icon">💰</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default Cart;
