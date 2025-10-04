import React from 'react';
import './Home.css';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';


// === Vidéo et images fixes ===
import bck1 from '../assets/bck1.mp4';
import p1 from '../assets/p1.jfif';
import p2 from '../assets/p2.jfif';
import p3 from '../assets/p3.jfif';
import logo from '../assets/foot.png';

// === Images produits ===
import s1 from '../assets/s1.jfif';
import s2 from '../assets/s2.jfif';
import s3 from '../assets/s3.jfif';
import s4 from '../assets/s4.png';
import s5 from '../assets/s5.jfif';
import s6 from '../assets/s6.jfif';
import s7 from '../assets/s7.jfif';
import s8 from '../assets/s8.jpg';
import cover from '../assets/cover.png';

// === Images Rooms et Funiro utilisent maintenant les images des produits ===

// ======================
// === Données produits ===
// ======================
const products = [
  {
    image: s1,
    name: 'Syltherine',
    hoverImage: cover,
    description: 'Stylish cafe chair',
    price: 'Rp 2.500.000',
    oldPrice: 'Rp 3.500.000',
    tag: '-30%',
  },
  {
    image: s2,
    hoverImage: cover,
    name: 'Leviosa',
    description: 'Stylish cafe chair',
    price: 'Rp 2.500.000',
  },
  {
    image: s3,
    name: 'Lolito',
    hoverImage: cover,
    description: 'Luxury big sofa',
    price: 'Rp 7.000.000',
    oldPrice: 'Rp 14.000.000',
    tag: '-50%',
  },
  {
    image: s4,
    name: 'Respira',
    hoverImage: cover,
    description: 'Outdoor bar table and stool',
    price: 'Rp 500.000',
    tag: 'New',
  },
  {
    image: s5,
    name: 'Grifo',
    hoverImage: cover,
    description: 'Night lamp',
    price: 'Rp 1.500.000',
  },
  {
    image: s6,
    name: 'Muggo',
    hoverImage: cover,
    description: 'Small mug',
    price: 'Rp 150.000',
    tag: 'New',
  },
  {
    image: s7,
    name: 'Pingky',
    hoverImage: cover,
    description: 'Cute bed set',
    price: 'Rp 7.000.000',
    oldPrice: 'Rp 14.000.000',
    tag: '-50%',
  },
  {
    image: s8,
    name: 'Potty',
    hoverImage: cover,
    description: 'Minimalist flower pot',
    price: 'Rp 500.000',
    tag: 'New',
  },
];

// ======================
// === Composant Home ===
// ======================
const Home = () => {
  const { addToFavorites, addToCart, addToCompare, shareProduct, isFavorite } = useApp();

  const handleFavoriteClick = (e, product) => {
    e.stopPropagation();
    const success = addToFavorites(product);
    if (success) {
      alert(`${product.name} ajouté aux favoris !`);
    } else {
      alert(`${product.name} est déjà dans vos favoris !`);
    }
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart(product);
    alert(`${product.name} ajouté au panier !`);
  };

  const handleCompareClick = (e, product) => {
    e.stopPropagation();
    const success = addToCompare(product);
    if (success) {
      alert(`${product.name} ajouté à la comparaison !`);
    }
  };

  const handleShareClick = (e, product) => {
    e.stopPropagation();
    shareProduct(product);
  };
  const navigate = useNavigate();


  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <div className="heroContainer">
        <video className="videoBackground" autoPlay muted loop playsInline>
          <source src={bck1} type="video/mp4" />
        </video>

        <div className="overlayBox">
          <p className="newArrival">New Arrival</p>
          <h1 className="title">Discover Our New Collection</h1>
          <p className="description">
  Plongez dans l'élégance contemporaine avec notre nouvelle collection de salons modernes.  
  Des lignes épurées, des textures luxueuses, et un confort inégalé pour sublimer votre intérieur.
</p>

          <button className="buyNow" onClick={() => navigate('/shop')}>
  BUY NOW
</button>

        </div>
      </div>

      {/* ===== BROWSE THE RANGE ===== */}
      <section className="browseSection">
        <div className="container">
          <h1 className="browseTitle">Browse The Range</h1>
          <p className="browseSubtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          <div className="browseGrid">
            <div className="browseItem">
              <img src={p1} alt="Dining" className="browseImage" />
              <p className="browseLabel">Dining</p>
            </div>
            <div className="browseItem">
              <img src={p2} alt="Living" className="browseImage" />
              <p className="browseLabel">Living</p>
            </div>
            <div className="browseItem">
              <img src={p3} alt="Bedroom" className="browseImage" />
              <p className="browseLabel">Bedroom</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== OUR PRODUCTS ===== */}
      <section className="productsSection">
        <h2 className="productsTitle">Our Products</h2>
        <div className="productsGrid">
          {products.map((prod, index) => (
            <div className="productCard" key={index}>
              <div className="productImageWrapper">
                <img
                  src={prod.image}
                  alt={prod.name}
                  className={`productImage ${prod.hoverImage ? 'hoverSwap' : ''}`}
                />
                {prod.hoverImage && (
                  <img
                    src={prod.hoverImage}
                    alt={`${prod.name} hover`}
                    className="productImage hoverImage"
                  />
                )}
                {prod.tag && (
                  <span
                    className={`productTag ${
                      prod.tag === 'New' ? 'new' : 'discount'
                    }`}
                  >
                    {prod.tag}
                  </span>
                )}
                
                {/* Boutons d'action */}
                <div className="productActions">
                  <button 
                    className={`actionBtn favoriteBtn ${isFavorite(prod.id || index) ? 'active' : ''}`}
                    onClick={(e) => handleFavoriteClick(e, { ...prod, id: prod.id || index })}
                    title="Ajouter aux favoris"
                  >
                    ❤️
                  </button>
                  <button 
                    className="actionBtn cartBtn"
                    onClick={(e) => handleAddToCart(e, { ...prod, id: prod.id || index })}
                    title="Ajouter au panier"
                  >
                    🛒
                  </button>
                  <button 
                    className="actionBtn compareBtn"
                    onClick={(e) => handleCompareClick(e, { ...prod, id: prod.id || index })}
                    title="Comparer"
                  >
                    ⚖️
                  </button>
                  <button 
                    className="actionBtn shareBtn"
                    onClick={(e) => handleShareClick(e, { ...prod, id: prod.id || index })}
                    title="Partager"
                  >
                    📤
                  </button>
                </div>
              </div>

              <div className="productInfo">
                <h3 className="productName">{prod.name}</h3>
                <p className="productDesc">{prod.description}</p>
                <div className="productPrices">
                  <span className="price">{prod.price}</span>
                  {prod.oldPrice && (
                    <span className="oldPrice">{prod.oldPrice}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="shopNowWrapper">
  <button className="shopNowBtn" onClick={() => navigate('/shop')}>
    Show More
  </button>
</div>

      </section>

      {/* ===== ROOMS INSPIRATION ===== */}
      <section className="roomsSection">
        <div className="roomsContainer">
          <div className="roomsText">
            <h2>50+ Beautiful rooms inspiration</h2>
            <p>
              Our designer already made a lot of beautiful prototypes of rooms
              that inspire you
            </p>
            <button className="exploreBtn">Explore More</button>
          </div>

          <div className="roomsGallery">
            <div className="roomCard largeCard">
              <img src={s7} alt="Bed Room" />
              <div className="roomOverlay">
                <div className="roomInfo">
                  <span className="roomNumber">01 — Bed Room</span>
                  <h3 className="roomTitle">
                    Inner Peace <span className="arrow">→</span>
                  </h3>
                </div>
              </div>
            </div>

            <div className="rightColumn">
              <div className="smallImages">
                <div className="roomCard smallCard">
                  <img src={s1} alt="Living Room" />
                  <div className="roomOverlay">
                    <div className="roomInfo">
                      <span className="roomNumber">02 — Living Room</span>
                      <h3 className="roomTitle">
                        Modern Living <span className="arrow">→</span>
                      </h3>
                    </div>
                  </div>
                </div>
                <div className="roomCard smallCard">
                  <img src={s3} alt="Kitchen" />
                  <div className="roomOverlay">
                    <div className="roomInfo">
                      <span className="roomNumber">03 — Kitchen</span>
                      <h3 className="roomTitle">
                        Cozy Kitchen <span className="arrow">→</span>
                      </h3>
                    </div>
                  </div>
                </div>
              </div>

              <div className="roomsNavigation">
                <div className="dots">
                  <span className="dot active"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                </div>
                <button className="nextArrow">→</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FUNIRO SECTION ===== */}
      <section className="funiroSection">
        <h2 className="funiroTitle">Share your setup with <br/> #FuniroFurniture</h2>
        <div className="funiroGallery">
          <img src={s1} alt="Syltherine" className="funiroImg f1" />
          <img src={s2} alt="Leviosa" className="funiroImg f2" />
          <img src={s3} alt="Lolito" className="funiroImg f3" />
          <img src={s4} alt="Respira" className="funiroImg f4" />
          <img src={s5} alt="Grifo" className="funiroImg f5" />
          <img src={s6} alt="Muggo" className="funiroImg f6" />
          <img src={s7} alt="Pingky" className="funiroImg f7" />
          <img src={s8} alt="Potty" className="funiroImg f8" />
          <img src={s1} alt="Syltherine" className="funiroImg f9" />
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footerContent">
          <div className="footerSection">
            <img src={logo} alt="Logo" className="footerLogo" />
            <p className="footerText">
              400 University Drive Suite 200
              <br />
              Coral Gables, FL 33134 USA
            </p>
          </div>
          <div className="footerSection">
            <h4 className="footerHeading">Links</h4>
            <ul className="footerList">
              <li>Home</li>
              <li>Shop</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="footerSection">
            <h4 className="footerHeading">Help</h4>
            <ul className="footerList">
              <li>Payment Options</li>
              <li>Returns</li>
              <li>Privacy Policies</li>
            </ul>
          </div>
          <div className="footerSection">
            <h4 className="footerHeading">Newsletter</h4>
            <div className="newsletter">
              <input
                type="email"
                placeholder="Enter Your Email Address"
                className="newsletterInput"
              />
              <button className="newsletterButton">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="footerBottom">
          <p className="copyright">© 2023 Greemind. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Home;
