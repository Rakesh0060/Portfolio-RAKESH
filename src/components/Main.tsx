import React from "react";
import "../assets/styles/Main.scss";
import profile from "../assets/images/profilephoto.jpg";
import CopilotPreview from "./CopilotPreview";

function Main() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="wrap hero-grid">
        <div className="hero-text rise">
          <div className="who">
            <img src={profile} alt="Kakkireni Rakesh" width={40} height={40} />
            <div>
              <b>Kakkireni Rakesh</b>
              <span>AI Data Engineer</span>
            </div>
          </div>
          <h1 id="hero-heading">I build RAG pipelines, ETL workflows and data-quality checks</h1>
          <p className="lede">
            Python and SQL systems with retrieval, vector search and validation, from notebooks through deployed apps.
            Based in Hyderabad.
          </p>
          <div className="actions">
            <a className="btn btn-primary" href="#projects">View projects</a>
            <a className="btn btn-secondary" href="#contact">Contact</a>
          </div>
        </div>
        <div className="rise rise-delay">
          <CopilotPreview />
        </div>
      </div>
    </section>
  );
}

export default Main;
