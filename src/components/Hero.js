import React from 'react';
import './components.css';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="section">
        <div className="hero-content">
          <motion.div 
            className="hero-text"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Hi, I'm Jonel J. Boyore
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              from Satima Compound, Talon Dos, Las Piñas, and I'm a person who loves adventure, competition, and making the most out of every moment through playing basketball, online games, and traveling to discover new places and experiences.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.a 
                className="btn-primary" 
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                See my work
              </motion.a>
            </motion.p>
          </motion.div>
          <motion.div 
            className="profile-image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.02, rotate: 2 }}
          >
            <img src="/ProfileF.png" alt="Jonel Boyore" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
