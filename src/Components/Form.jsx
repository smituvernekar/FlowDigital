import React from "react";
import "./Form.css";

const Form = () => {
  return (
    <section className="contact" id="getintouch">
      <div className="contact-container">

        {/* Left Content */}
        <div className="contact-info">
          <span className="contact-tag">Contact Us</span>
          <h2>Let’s Grow Your Business Online</h2>
          <p>
            Have an idea or need a professional website?  
            FlowDigital is here to help you build a strong digital presence
            that attracts customers and grows your business.
          </p>

          <ul>
            <li>✔ Free Consultation</li>
            <li>✔ Fast Response</li>
            <li>✔ Affordable Pricing</li>
            <li>✔ Long-Term Support</li>
          </ul>
        </div>

        {/* Right Form */}
        <form className="contact-form">
          <h3>Send Us a Message</h3>

          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Tell us about your project" required></textarea>

          <button type="submit">Send Message</button>
          <p className="form-note">
            We’ll get back to you within 24 hours.
          </p>
        </form>

      </div>
    </section>
  );
};

export default Form;
