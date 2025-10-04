import React from "react";
import "./Footer.css"; 
import logo from "../assets/foot.png"; // ajuste le chemin si besoin

const Footer = () => {
  return (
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
        <p className="copyright">
          © 2023 Greemind. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
