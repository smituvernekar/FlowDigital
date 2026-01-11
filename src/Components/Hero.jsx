import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1>
          We Build <span>Powerful Websites</span><br />
          That Grow Your Business
        </h1>

        <p>
          FlowDigital helps businesses go online with modern, fast and
          conversion-focused websites that attract customers and increase sales.
        </p>

        <div className="hero-buttons">
          <a href="#getintouch" className="hero-btn primary">
            Get a Website
          </a>
          <a href="#about" className="hero-btn secondary">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
