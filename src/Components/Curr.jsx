import React from "react";
import "./Curr.css";
import eduImg from "../assets/educational.png";
import groceryImg from "../assets/grocerywala.png";
import portfolioImg from "../assets/portfolio.png";

const Curr = () => {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">

        <div className="projects-header">
          <span className="projects-tag">Real Work</span>
          <h2>Our Real Projects</h2>
          <p>
            Real-world websites built with modern technologies, focused on
            performance, responsiveness, and user experience.
          </p>
        </div>

        <div className="projects-grid">

          {/* Project 1 */}
          <div className="project-card">
            <img src={eduImg} alt="Educational Website" />
            <h3>Edusity – Educational Platform</h3>
            <p>
              A modern educational website designed for online learning,
              featuring structured content and responsive UI.
            </p>
            <div className="project-tech">
              <span>React</span>
              <span>CSS</span>
              <span>Vercel</span>
            </div>
            <div className="project-links">
              <a href="https://github.com/smituvernekar/firstproject" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://firstproject-three-teal.vercel.app/" target="_blank" rel="noreferrer">Live Demo</a>
            </div>
          </div>

          {/* Project 2 */}
          <div className="project-card">
            <img src={groceryImg} alt="Grocery Website" />
            <h3>GreenCart – Online Grocery Store</h3>
            <p>
              An online grocery shopping website with product listings,
              categories, and a smooth responsive design.
            </p>
            <div className="project-tech">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>
            <div className="project-links">
              <a href="https://github.com/smituvernekar/Greencart" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://greencart-beta-two.vercel.app/" target="_blank" rel="noreferrer">Live Demo</a>
            </div>
          </div>

          {/* Project 3 */}
          <div className="project-card">
            <img src={portfolioImg} alt="Portfolio Website" />
            <h3>Personal Portfolio Website</h3>
            <p>
              A clean and professional portfolio website to showcase projects,
              skills, and contact information.
            </p>
            <div className="project-tech">
              <span>React</span>
              <span>Responsive</span>
            </div>
            <div className="project-links">
              <a href="https://github.com/smituvernekar/smitu-portfolio" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://smitu-portfolio.vercel.app/" target="_blank" rel="noreferrer">Live Demo</a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Curr;
