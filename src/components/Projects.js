import React from 'react';
import projects from '../data/projects';
import './components.css';
import { motion } from 'framer-motion';

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Projects
      </motion.h2>
      <div className="projects-grid">
        {projects.map((p, index) => (
          <motion.article 
            className="project-card" 
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ y: -5 }}
          >
            <div className="project-image-container">
              <img 
                src={p.image} 
                alt={p.title} 
                className="project-image"
              />
              <div className="project-overlay">
                <motion.a 
                  href={p.demo} 
                  target="_blank" 
                  rel="noreferrer"
                  className="project-link"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Project
                </motion.a>
              </div>
            </div>
            <div className="project-content">
              <h3>{p.title}</h3>
              <p className="project-description">{p.description}</p>
              <div className="project-tech">
                {p.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
