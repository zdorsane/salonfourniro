import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';
import Footer from '../components/Footer';

// Import des images
import pr1 from '../assets/pr1.jpg';
import pr2 from '../assets/pr2.jpg';
import pr3 from '../assets/pr3.jpg';

const Checkout = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    // Informations de facturation
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
    
    // Informations de livraison
    shippingFirstName: '',
    shippingLastName: '',
    shippingAddress: '',
    shippingCity: '',
    shippingZipCode: '',
    shippingCountry: '',
    
    // Méthode de paiement
    paymentMethod: 'credit-card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    
    // Options
    saveInfo: false,
    newsletter: false
  });

  const [orderItems] = useState([
    {
      id: 1,
      name: "ASGAARD SOFA",
      price: 250000,
      quantity: 1,
      image: pr1,
      color: "Purple",
      size: "Medium"
    },
    {
      id: 2,
      name: "Syltherine",
      price: 2500000,
      quantity: 2,
      image: pr2,
      color: "Brown",
      size: "Large"
    },
    {
      id: 3,
      name: "Leviosa",
      price: 2500000,
      quantity: 1,
      image: pr3,
      color: "Gray",
      size: "Small"
    }
  ]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const calculateSubtotal = () => {
    return orderItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateShipping = () => {
    return 0; // Free shipping
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.1; // 10% tax
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateShipping() + calculateTax();
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logique de traitement de la commande
    console.log('Order submitted:', formData);
    alert('Commande confirmée avec succès !');
    navigate('/');
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span>Home</span>
        <span className="separator">&gt;</span>
        <span>Shop</span>
        <span className="separator">&gt;</span>
        <span>Cart</span>
        <span className="separator">&gt;</span>
        <span className="current">Checkout</span>
      </div>

      <div className="checkout-container">
        <div className="checkout-header">
          <h1>Checkout</h1>
          <p>Complete your order</p>
        </div>

        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="checkout-content">
            {/* Formulaire de commande */}
            <div className="checkout-form-section">
              {/* Informations de facturation */}
              <div className="form-section">
                <h2>Billing Information</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name *</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name *</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="address">Address *</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">City *</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="zipCode">ZIP Code *</label>
                    <input
                      type="text"
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="country">Country *</label>
                    <select
                      id="country"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Country</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="FR">France</option>
                      <option value="DE">Germany</option>
                      <option value="UK">United Kingdom</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Informations de livraison */}
              <div className="form-section">
                <h2>Shipping Information</h2>
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="sameAsBilling"
                    name="sameAsBilling"
                    checked={formData.sameAsBilling}
                    onChange={(e) => {
                      setFormData(prev => ({
                        ...prev,
                        sameAsBilling: e.target.checked,
                        shippingFirstName: e.target.checked ? prev.firstName : '',
                        shippingLastName: e.target.checked ? prev.lastName : '',
                        shippingAddress: e.target.checked ? prev.address : '',
                        shippingCity: e.target.checked ? prev.city : '',
                        shippingZipCode: e.target.checked ? prev.zipCode : '',
                        shippingCountry: e.target.checked ? prev.country : ''
                      }));
                    }}
                  />
                  <label htmlFor="sameAsBilling">Same as billing address</label>
                </div>

                {!formData.sameAsBilling && (
                  <>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="shippingFirstName">First Name *</label>
                        <input
                          type="text"
                          id="shippingFirstName"
                          name="shippingFirstName"
                          value={formData.shippingFirstName}
                          onChange={handleInputChange}
                          required={!formData.sameAsBilling}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="shippingLastName">Last Name *</label>
                        <input
                          type="text"
                          id="shippingLastName"
                          name="shippingLastName"
                          value={formData.shippingLastName}
                          onChange={handleInputChange}
                          required={!formData.sameAsBilling}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="shippingAddress">Address *</label>
                      <input
                        type="text"
                        id="shippingAddress"
                        name="shippingAddress"
                        value={formData.shippingAddress}
                        onChange={handleInputChange}
                        required={!formData.sameAsBilling}
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="shippingCity">City *</label>
                        <input
                          type="text"
                          id="shippingCity"
                          name="shippingCity"
                          value={formData.shippingCity}
                          onChange={handleInputChange}
                          required={!formData.sameAsBilling}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="shippingZipCode">ZIP Code *</label>
                        <input
                          type="text"
                          id="shippingZipCode"
                          name="shippingZipCode"
                          value={formData.shippingZipCode}
                          onChange={handleInputChange}
                          required={!formData.sameAsBilling}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="shippingCountry">Country *</label>
                        <select
                          id="shippingCountry"
                          name="shippingCountry"
                          value={formData.shippingCountry}
                          onChange={handleInputChange}
                          required={!formData.sameAsBilling}
                        >
                          <option value="">Select Country</option>
                          <option value="US">United States</option>
                          <option value="CA">Canada</option>
                          <option value="FR">France</option>
                          <option value="DE">Germany</option>
                          <option value="UK">United Kingdom</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Méthode de paiement */}
              <div className="form-section">
                <h2>Payment Method</h2>
                
                <div className="payment-methods">
                  <div className="payment-option">
                    <input
                      type="radio"
                      id="credit-card"
                      name="paymentMethod"
                      value="credit-card"
                      checked={formData.paymentMethod === 'credit-card'}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="credit-card">
                      <span className="payment-icon">💳</span>
                      Credit Card
                    </label>
                  </div>
                  
                  <div className="payment-option">
                    <input
                      type="radio"
                      id="paypal"
                      name="paymentMethod"
                      value="paypal"
                      checked={formData.paymentMethod === 'paypal'}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="paypal">
                      <span className="payment-icon">🏦</span>
                      PayPal
                    </label>
                  </div>
                  
                  <div className="payment-option">
                    <input
                      type="radio"
                      id="bank-transfer"
                      name="paymentMethod"
                      value="bank-transfer"
                      checked={formData.paymentMethod === 'bank-transfer'}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="bank-transfer">
                      <span className="payment-icon">🏛️</span>
                      Bank Transfer
                    </label>
                  </div>
                </div>

                {formData.paymentMethod === 'credit-card' && (
                  <div className="card-details">
                    <div className="form-group">
                      <label htmlFor="cardName">Name on Card *</label>
                      <input
                        type="text"
                        id="cardName"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="cardNumber">Card Number *</label>
                      <input
                        type="text"
                        id="cardNumber"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        placeholder="1234 5678 9012 3456"
                        required
                      />
                    </div>
                    
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="expiryDate">Expiry Date *</label>
                        <input
                          type="text"
                          id="expiryDate"
                          name="expiryDate"
                          value={formData.expiryDate}
                          onChange={handleInputChange}
                          placeholder="MM/YY"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="cvv">CVV *</label>
                        <input
                          type="text"
                          id="cvv"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleInputChange}
                          placeholder="123"
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Options supplémentaires */}
              <div className="form-section">
                <h2>Additional Options</h2>
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="saveInfo"
                    name="saveInfo"
                    checked={formData.saveInfo}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="saveInfo">Save my information for next time</label>
                </div>
                
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="newsletter"
                    name="newsletter"
                    checked={formData.newsletter}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="newsletter">Subscribe to our newsletter</label>
                </div>
              </div>
            </div>

            {/* Résumé de la commande */}
            <div className="order-summary">
              <div className="summary-card">
                <h3>Order Summary</h3>
                
                <div className="order-items">
                  {orderItems.map((item) => (
                    <div key={item.id} className="order-item">
                      <div className="item-image">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="item-details">
                        <h4>{item.name}</h4>
                        <p>Color: {item.color} | Size: {item.size}</p>
                        <p>Qty: {item.quantity}</p>
                      </div>
                      <div className="item-price">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="summary-totals">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>{formatPrice(calculateSubtotal())}</span>
                  </div>
                  
                  <div className="summary-row">
                    <span>Shipping:</span>
                    <span>{formatPrice(calculateShipping())}</span>
                  </div>
                  
                  <div className="summary-row">
                    <span>Tax:</span>
                    <span>{formatPrice(calculateTax())}</span>
                  </div>
                  
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>{formatPrice(calculateTotal())}</span>
                  </div>
                </div>

                <button type="submit" className="btn-place-order">
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      <Footer />
    </>
  );
};

export default Checkout;
