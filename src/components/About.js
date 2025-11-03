import React from 'react';
import './components.css';
import { motion } from 'framer-motion';

export default function About(){
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.section 
      id="about" 
      className="section about-section"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={container}
    >
      <motion.h2 variants={item}>About Me</motion.h2>
      <div className="about-content">
        <motion.p 
          className="about-text"
          variants={item}
        >
          I'm not really good at coding, but I always try my best to learn and improve little by little. 
          I know that mastering coding takes time, patience, and a lot of practice, so I keep pushing 
          myself to understand more every day. I'm also not afraid to ask for help from others, because 
          I believe that learning becomes easier and more meaningful when shared with people who are 
          willing to guide and support you. Even though I make mistakes sometimes, I see them as 
          opportunities to grow and become better. I may not be the best now, but I'm determined to 
          keep trying until I get there.
        </motion.p>
        <motion.div 
          className="skills-section"
          variants={item}
        >
          <motion.h3 variants={item}>Skills</motion.h3>
          <motion.div 
            className="skills-list"
            variants={container}
          >
            <motion.span 
              className="skill-tag"
              variants={item}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              HTML
            </motion.span>
            <motion.span 
              className="skill-tag"
              variants={item}
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              CSS
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
