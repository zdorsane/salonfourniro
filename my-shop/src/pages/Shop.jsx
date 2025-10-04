import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Shop.css';
import bck from '../assets/bck.jpg';
import { useApp } from '../context/AppContext';

// import des icônes de la barre
import i1 from '../assets/i1.png';
import i2 from '../assets/i2.png';
import i3 from '../assets/i3.png';
import i4 from '../assets/i4.png';

// import des produits
import pr1 from '../assets/pr1.jpg';
import pr2 from '../assets/pr2.jpg';
import pr3 from '../assets/pr3.jpg';
import pr4 from '../assets/pr4.jpg';
import pr5 from '../assets/pr5.jpg';
import pr6 from '../assets/pr6.jpg';
import pr7 from '../assets/pr7.jpg';
import pr8 from '../assets/pr8.jpg';
import pr9 from '../assets/pr9.jpg';
import pr10 from '../assets/pr10.jpg';
import pr11 from '../assets/pr11.jpg';
import pr12 from '../assets/pr12.jpg';
import pr13 from '../assets/pr13.jpg';
import pr14 from '../assets/pr14.jpg';
import pr15 from '../assets/pr15.jpg';
import pr16 from '../assets/pr16.jpg';
import pr17 from '../assets/pr17.jpg';
import pr18 from '../assets/pr18.jpg';
import pr19 from '../assets/pr19.jpg';
import pr20 from '../assets/pr20.jpg';
import pr21 from '../assets/pr21.jpg';
import pr22 from '../assets/pr22.jpg';
import pr23 from '../assets/pr23.jpg';
import pr24 from '../assets/pr24.jpg';
import pr25 from '../assets/pr25.jpg';


import cover from '../assets/cover.png';

// === Import des icônes features ===
import l1 from '../assets/l1.png';
import l2 from '../assets/l2.png';
import l3 from '../assets/l3.png';
import l4 from '../assets/l4.png';
import Footer from "../components/Footer";


const products = [
  { 
    id: 1, 
    img: pr1, 
    title: "ASGAARD SOFA", 
    price: "Rs. 250,000", 
    oldPrice: "Rs. 300,000", 
    tag: "-17%",
    description: "Premium comfort meets modern design in this luxurious sofa. Crafted with the finest materials and attention to detail."
  },
  { 
    id: 2, 
    img: pr2, 
    title: "Syltherine", 
    price: "Rs. 2,500,000", 
    oldPrice: "Rs. 3,500,000", 
    tag: "-29%",
    description: "Elegant and sophisticated, this piece brings timeless beauty to any living space with its classic design."
  },
  { 
    id: 3, 
    img: pr3, 
    title: "Leviosa", 
    price: "Rs. 2,500,000", 
    oldPrice: "", 
    tag: "",
    description: "Lightweight yet sturdy, perfect for modern homes seeking both functionality and contemporary style."
  },
  { 
    id: 4, 
    img: pr4, 
    title: "Lolito", 
    price: "Rs. 7,000,000", 
    oldPrice: "Rs. 14,000,000", 
    tag: "-50%",
    description: "A statement piece that combines bold design with exceptional comfort. Perfect for making a lasting impression."
  },
  { 
    id: 5, 
    img: pr5, 
    title: "Respira", 
    price: "Rs. 500,000", 
    oldPrice: "", 
    tag: "New",
    description: "Fresh and innovative design that breathes new life into your space. Modern aesthetics meet practical functionality."
  },
  { 
    id: 6, 
    img: pr6, 
    title: "Nordic Chair", 
    price: "Rs. 1,800,000", 
    oldPrice: "Rs. 2,200,000", 
    tag: "-18%",
    description: "Inspired by Scandinavian design, this chair offers minimalist beauty and exceptional comfort for daily use."
  },
  { 
    id: 7, 
    img: pr7, 
    title: "Vintage Table", 
    price: "Rs. 3,200,000", 
    oldPrice: "Rs. 4,000,000", 
    tag: "-20%",
    description: "Classic vintage charm with modern durability. This table brings character and warmth to any dining room."
  },
  { 
    id: 8, 
    img: pr8, 
    title: "Modern Lamp", 
    price: "Rs. 800,000", 
    oldPrice: "", 
    tag: "Sale",
    description: "Contemporary lighting solution that illuminates your space with style. Perfect for reading corners and workspaces."
  },
  { 
    id: 9, 
    img: pr9, 
    title: "Luxury Bed", 
    price: "Rs. 4,500,000", 
    oldPrice: "Rs. 5,500,000", 
    tag: "-18%",
    description: "Indulge in ultimate comfort with this premium bed frame. Designed for restful nights and elegant mornings."
  },
  { 
    id: 10, 
    img: pr10, 
    title: "Office Desk", 
    price: "Rs. 2,200,000", 
    oldPrice: "", 
    tag: "",
    description: "Productivity meets style in this ergonomic office desk. Perfect for home offices and professional workspaces."
  },
  { 
    id: 11, 
    img: pr11, 
    title: "Garden Bench", 
    price: "Rs. 1,500,000", 
    oldPrice: "Rs. 1,800,000", 
    tag: "-17%",
    description: "Weather-resistant outdoor seating that brings comfort to your garden or patio. Built to last through seasons."
  },
  { 
    id: 12, 
    img: pr12, 
    title: "Storage Cabinet", 
    price: "Rs. 1,200,000", 
    oldPrice: "", 
    tag: "New",
    description: "Smart storage solutions with sleek design. Organize your space beautifully with this versatile cabinet."
  },
  { 
    id: 13, 
    img: pr13, 
    title: "Dining Set", 
    price: "Rs. 3,800,000", 
    oldPrice: "Rs. 4,500,000", 
    tag: "-16%",
    description: "Complete dining experience with this elegant set. Perfect for family gatherings and dinner parties."
  },
  { 
    id: 14, 
    img: pr14, 
    title: "Bookshelf", 
    price: "Rs. 1,600,000", 
    oldPrice: "", 
    tag: "",
    description: "Display your collection with pride. This bookshelf combines functionality with aesthetic appeal."
  },
  { 
    id: 15, 
    img: pr15, 
    title: "Coffee Table", 
    price: "Rs. 1,900,000", 
    oldPrice: "Rs. 2,300,000", 
    tag: "-17%",
    description: "Centerpiece of your living room. This coffee table offers both style and practical storage solutions."
  },
  { 
    id: 16, 
    img: pr16, 
    title: "Mirror Frame", 
    price: "Rs. 600,000", 
    oldPrice: "", 
    tag: "Sale",
    description: "Reflect your style with this elegant mirror. Adds depth and light to any room while serving as art."
  },
  { id: 17, img: pr17, title: "Product 17", price: "Rs. 900,000", oldPrice: "", tag: "", description: "Description for product 17." },
{ id: 18, img: pr18, title: "Product 18", price: "Rs. 950,000", oldPrice: "Rs. 1,100,000", tag: "-14%", description: "Description for product 18." },
{ id: 19, img: pr19, title: "Product 19", price: "Rs. 1,200,000", oldPrice: "", tag: "New", description: "Description for product 19." },
{ id: 20, img: pr20, title: "Product 20", price: "Rs. 2,000,000", oldPrice: "Rs. 2,500,000", tag: "-20%", description: "Description for product 20." },
{ id: 21, img: pr21, title: "Product 21", price: "Rs. 1,100,000", oldPrice: "", tag: "", description: "Description for product 21." },
{ id: 22, img: pr22, title: "Product 22", price: "Rs. 1,800,000", oldPrice: "Rs. 2,100,000", tag: "-14%", description: "Description for product 22." },
{ id: 23, img: pr23, title: "Product 23", price: "Rs. 1,350,000", oldPrice: "", tag: "Sale", description: "Description for product 23." },
{ id: 24, img: pr24, title: "Product 24", price: "Rs. 2,200,000", oldPrice: "Rs. 2,800,000", tag: "-21%", description: "Description for product 24." },
{ id: 25, img: pr25, title: "Product 25", price: "Rs. 1,000,000", oldPrice: "", tag: "", description: "Description for product 25." },

];

const Shop = () => {
  const navigate = useNavigate();
  const { addToFavorites, addToCart, addToCompare, shareProduct, isFavorite } = useApp();

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };
  const [currentPage, setCurrentPage] = React.useState(1);
const productsPerPage = 12;

const totalPages = Math.ceil(products.length / productsPerPage);

const changePage = (page) => {
  if (page >= 1 && page <= totalPages) {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }
};



  const handleFavoriteClick = (e, product) => {
    e.stopPropagation();
    const success = addToFavorites(product);
    if (success) {
      alert(`${product.title} ajouté aux favoris !`);
    } else {
      alert(`${product.title} est déjà dans vos favoris !`);
    }
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart(product);
    alert(`${product.title} ajouté au panier !`);
  };

  const handleCompareClick = (e, product) => {
    e.stopPropagation();
    const success = addToCompare(product);
    if (success) {
      alert(`${product.title} ajouté à la comparaison !`);
    }
  };

  const handleShareClick = (e, product) => {
    e.stopPropagation();
    shareProduct(product);
  };

  return (
    <>
      {/* Banner */}
      <section className="shopBanner">
        <img src={bck} alt="Shop Background" className="shopBackground" />
        <div className="shopOverlay"></div>
        <h1 className="shopTitle">Shop</h1>
        <h2 className="shopSubtitle">Home &gt; Shop</h2>
      </section>
<div className="shopSection">

      {/* Bande icônes filtre + tri */}
      <section className="shopIcons">
        <div className="iconCard"><img src={i1} alt="Filter" /></div>
        <div className="iconCard"><img src={i2} alt="Grid View" /></div>
        <div className="iconCard"><img src={i3} alt="List View" /></div>
        <div className="iconCard"><img src={i4} alt="Other" /></div>

        <div className="divider"></div>

        <div className="resultsText">Showing 16 of {products.length} results</div>

        <div className="toolbarRight">
          <div className="showBlock">
            <span>Show</span>
            <div className="showBox">16</div>
          </div>
          <div className="sortBlock">
            <span>Sort by</span>
            <div className="sortBox">Default</div>
          </div>
        </div>
      </section>

      {/* Produits */}
      <section className="shopProducts">
        {products
            .slice((currentPage - 1) * productsPerPage, currentPage * productsPerPage)
            .map((pr) => (
              <div key={pr.id} className="productCard" onClick={() => handleProductClick(pr.id)}>
  <div className="imgWrapper">
    <img src={pr.img} alt={pr.title} className="productImg" />
    {pr.tag && <div className="tag">{pr.tag}</div>}
  </div>
  <div className="productInfo">
    <h3>{pr.title}</h3>
    <div className="productPriceContainer">
      <span className="price">{pr.price}</span>
      {pr.oldPrice && <span className="oldPrice">{pr.oldPrice}</span>}
    </div>
    <p className="productDescription">{pr.description}</p>
    <div className="productActions">
      <button className="actionBtn" onClick={(e) => handleFavoriteClick(e, pr)}>♥</button>
      <button className="actionBtn" onClick={(e) => handleCompareClick(e, pr)}>⟷</button>
      <button className="actionBtn" onClick={(e) => handleShareClick(e, pr)}>↗</button>
    </div>
  </div>
</div>

            ))}
      </section>

      {/* Pagination */}
      <div className="pagination">
  {[...Array(totalPages)].map((_, index) => (
    <button 
      key={index} 
      onClick={() => changePage(index + 1)}
      className={currentPage === index + 1 ? 'activePage' : ''}
    >
      {index + 1}
    </button>
  ))}
  {currentPage < totalPages && (
    <button onClick={() => changePage(currentPage + 1)}>Next</button>
  )}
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
    </div>  
        {/* ===== Footer ===== */}
    <Footer />
    </>
  );
};

export default Shop;
