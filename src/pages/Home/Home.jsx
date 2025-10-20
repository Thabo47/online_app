import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Floating Background Elements */}
      <div className="floating-element"></div>
      <div className="floating-element"></div>
      <div className="floating-element"></div>
      
      <section className="hero">
        <div className="hero-content">
          <h1>Shop Across Multiple Retailers</h1>
          <p>Find the best deals from Shoprite, Pick n Pay, Checkers and more in one place</p>
          <Link to="/products" className="cta-button">
            Start Shopping
          </Link>
        </div>
      </section>
      
      <section className="features">
        <div className="container">
          <h2>Why Shop With Us?</h2>
          <div className="feature-grid">
            <div className="feature">
              <h3>Compare Prices</h3>
              <p>See products from multiple retailers side by side</p>
            </div>
            <div className="feature">
              <h3>Best Deals</h3>
              <p>Find the lowest prices across all retailers</p>
            </div>
            <div className="feature">
              <h3>One Cart</h3>
              <p>Add items from different retailers to one cart</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;