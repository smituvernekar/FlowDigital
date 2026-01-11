import React from "react";
import "./Hero2.css";

const Hero2 = () => {
  return (
    <section className="hero2" id="about">
      <div className="hero2-container">

        <div className="hero2-content">
          <span className="hero2-tag">Why FlowDigital</span>

          <h2>
            We Build Digital Solutions That <span>Grow Your Business</span>
          </h2>

          <p className="hero2-desc">
            At FlowDigital, we help businesses go online with confidence.
            Our websites are not just visually appealing — they are fast,
            mobile-friendly, SEO-ready, and designed to convert visitors
            into customers.
          </p>

          <div className="hero2-points">
            <div className="point">🚀 Modern & Responsive Design</div>
            <div className="point">⚡ Fast Performance & SEO Optimized</div>
            <div className="point">📈 Business Growth–Focused Strategy</div>
            <div className="point">💰 Affordable & Transparent Pricing</div>
            <div className="point">🤝 Support Even After Launch</div>
          </div>

          <div className="hero2-actions">
            <a href="#getintouch" className="hero2-btn primary">
              Start Your Project
            </a>
            <a href="#services" className="hero2-btn secondary">
              View Services
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero2;
