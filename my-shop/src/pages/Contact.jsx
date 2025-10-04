import React, { useState } from 'react';
import './Contact.css';
import Footer from '../components/Footer';

// Import des icônes
import phoneIcon from '../assets/phone.png';
import emailIcon from '../assets/email.png';
import locationIcon from '../assets/location.png';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    alert('Message envoyé avec succès ! Nous vous répondrons bientôt.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <>

      <div className="contact-container">
        {/* Header */}
        <div className="contact-header">
          <h1>Get In Touch</h1>
          <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>

        <div className="contact-content">
          {/* Informations de contact */}
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">
                <img src={phoneIcon} alt="Phone" />
              </div>
              <div className="info-content">
                <h3>Phone</h3>
                <p>+1 (555) 123-4567</p>
                <p>+1 (555) 987-6543</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <img src={emailIcon} alt="Email" />
              </div>
              <div className="info-content">
                <h3>Email</h3>
                <p>info@furnishop.com</p>
                <p>support@furnishop.com</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <img src={locationIcon} alt="Location" />
              </div>
              <div className="info-content">
                <h3>Address</h3>
                <p>123 Furniture Street</p>
                <p>New York, NY 10001</p>
                <p>United States</p>
              </div>
            </div>
          </div>

          {/* Formulaire de contact */}
          <div className="contact-form-section">
            <div className="form-container">
              <h2>Send us a Message</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="What's this about?"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="6"
                    placeholder="Tell us more about your inquiry..."
                  ></textarea>
                </div>

                <button type="submit" className="btn-send-message">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Carte et heures d'ouverture */}
        <div className="contact-additional">
          <div className="map-section">
            <h2>Find Us</h2>
            <div className="map-placeholder">
              <div className="map-content">
                <h3>📍 Our Location</h3>
                <p>123 Furniture Street, New York, NY 10001</p>
                <p>We're located in the heart of the city, easily accessible by public transportation.</p>
                <button className="btn-get-directions">
                  Get Directions
                </button>
              </div>
            </div>
          </div>

          <div className="hours-section">
            <h2>Business Hours</h2>
            <div className="hours-list">
              <div className="hours-item">
                <span className="day">Monday - Friday</span>
                <span className="time">9:00 AM - 6:00 PM</span>
              </div>
              <div className="hours-item">
                <span className="day">Saturday</span>
                <span className="time">10:00 AM - 4:00 PM</span>
              </div>
              <div className="hours-item">
                <span className="day">Sunday</span>
                <span className="time">Closed</span>
              </div>
            </div>

            <div className="emergency-contact">
              <h3>Emergency Contact</h3>
              <p>For urgent matters outside business hours:</p>
              <p className="emergency-phone">+1 (555) 911-HELP</p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>What is your return policy?</h3>
              <p>We offer a 30-day return policy for all items in original condition. Custom items are not eligible for returns.</p>
            </div>
            <div className="faq-item">
              <h3>Do you offer delivery services?</h3>
              <p>Yes, we provide free delivery within 50 miles of our store. Additional charges may apply for longer distances.</p>
            </div>
            <div className="faq-item">
              <h3>Can I customize furniture?</h3>
              <p>Absolutely! We offer custom furniture design services. Contact us to discuss your specific requirements.</p>
            </div>
            <div className="faq-item">
              <h3>What payment methods do you accept?</h3>
              <p>We accept all major credit cards, PayPal, and bank transfers. Financing options are also available.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Contact;
