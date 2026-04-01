import React from 'react';

function Hero({ setActivePage }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-tag">✨ New Collection 2026</div>
        <h1>
          Discover Your <span>Perfect Style</span> Today
        </h1>
        <p>
          Shop the latest trends with exclusive deals on thousands of products.
          Premium quality, lightning-fast delivery, and hassle-free returns.
        </p>
        <div className="hero-btns">
          <button className="btn-primary" onClick={() => setActivePage('shop')}>
            Shop Now →
          </button>
          <button className="btn-outline" onClick={() => setActivePage('about')}>
            Learn More
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <div className="stat-num">50K+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat">
            <div className="stat-num">10K+</div>
            <div className="stat-label">Products</div>
          </div>
          <div className="stat">
            <div className="stat-num">4.9★</div>
            <div className="stat-label">Avg. Rating</div>
          </div>
          <div className="stat">
            <div className="stat-num">Free</div>
            <div className="stat-label">Shipping Over $49</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
