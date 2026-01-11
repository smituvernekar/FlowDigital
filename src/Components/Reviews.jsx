import React from "react";
import "./Reviews.css";

const Reviews = () => {
  return (
    <section className="review-section" id="reviews">
      <div className="review-container">

        <div className="review-header">
          <span className="review-tag">Testimonials</span>
          <h3>⭐ Trusted by Happy Clients</h3>
          <p>
            We help businesses grow online with high-quality websites,
            modern design, and reliable support. Our clients love working with us.
          </p>
        </div>

        <div className="review-cards">

          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p>
              FlowDigital delivered exactly what we needed. The website looks
              professional, works perfectly on mobile, and loads very fast.
            </p>
            <h4>Rahul Patil</h4>
            <span>Business Owner</span>
          </div>

          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p>
              Very smooth experience from start to finish. Clear communication,
              on-time delivery, and excellent support even after launch.
            </p>
            <h4>Anita Kulkarni</h4>
            <span>Service Provider</span>
          </div>

          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p>
              Affordable pricing with premium quality work. FlowDigital truly
              understands business needs and digital growth.
            </p>
            <h4>Vikram Desai</h4>
            <span>Startup Founder</span>
          </div>

        </div>

        <div className="review-footer">
          <p>
            ⭐⭐⭐⭐⭐ <strong>5.0 Average Rating</strong>  
            <br />Let’s build something amazing together
          </p>

          <a href="#getintouch" className="review-btn">
            Get Started
          </a>
        </div>

      </div>
    </section>
  );
};

export default Reviews;
