import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import ScrollToTop from './components/ScrollToTop';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="App">
      <Header />
      <main className="site-main">
        <Hero />
        <Projects />
        <About />
        <Contact />
        <ScrollToTop />
      </main>
      <motion.footer 
        className="site-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        © {new Date().getFullYear()} Jonel J. Boyore
      </motion.footer>
    </div>
  );
}

export default App;
