import React from "react";
import "./CurrentProject.css";

const CurrentProjects = () => {
  return (
    <section className="projects">
      <div className="projects-header">
        <h2>Our Current Projects</h2>
        <p>Some of the exciting projects we are currently working on</p>
      </div>

      <div className="projects-grid">
        <div className="project-card">Business Website</div>
        <div className="project-card">E-Commerce Store</div>
        <div className="project-card">Portfolio Website</div>
      </div>
    </section>
  );
};

export default CurrentProjects;
