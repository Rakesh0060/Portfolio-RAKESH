import React from "react";
import "../assets/styles/About.scss";

function About() {
  return (
    <section className="block" id="about" aria-labelledby="about-heading">
      <div className="wrap block-head">
        <h2 id="about-heading">About</h2>
        <div className="about-body">
          <p>
            I'm an AI and data science graduate from Saveetha School of Engineering (B.Tech, 2021–2025, CGPA 7.7/10),
            based in Hyderabad. I build Python and SQL pipelines and retrieval applications, including a RAG assistant
            that answers questions from research papers with source citations.
          </p>
          <p>
            I interned as a Python developer at TechnoHacks EduTech, writing modular scripts for data processing and
            validation. I also hold certifications in Oracle Cloud Infrastructure AI Foundations, SQL for Data
            Engineering, Data Engineering Fundamentals and Data Science from Besant Technologies.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
