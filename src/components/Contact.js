import React from 'react';
import './components.css';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { motion } from 'framer-motion';

export default function Contact(){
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
      id="contact" 
      className="section contact-section"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={container}
    >
      <motion.h2 variants={item}>Let's Connect</motion.h2>
      <motion.div className="contact-content" variants={container}>
        <div className="contact-info">
          <motion.div 
            className="contact-item"
            variants={item}
            whileHover={{ x: 10 }}
          >
            <motion.div 
              className="contact-icon"
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <MdEmail />
            </motion.div>
            <div className="contact-details">
              <motion.h3 variants={item}>Email</motion.h3>
              <motion.a 
                href="mailto:jonel.boyore@cvsu.edu.ph"
                whileHover={{ scale: 1.05 }}
              >
                jonel.boyore@cvsu.edu.ph
              </motion.a>
            </div>
          </motion.div>
          <motion.div 
            className="contact-item"
            variants={item}
          >
            <motion.h3 variants={item}>Social Media</motion.h3>
            <motion.div 
              className="social-links"
              variants={container}
            >
              <motion.a 
                href="https://www.facebook.com/jonel.boyore.2025" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-icon"
                variants={item}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaFacebookF />
                <span>Facebook</span>
              </motion.a>
              <motion.a 
                href="https://www.instagram.com/jonel_boyore?igsh=MXI1bml1bTRrNHRjMg==" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-icon"
                variants={item}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaInstagram />
                <span>Instagram</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}
