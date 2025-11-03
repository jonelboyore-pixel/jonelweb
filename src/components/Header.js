import React, { useState } from 'react';
import './components.css';
import useDarkMode from '../hooks/useDarkMode';

export default function Header() {
  const [isDark, toggleDark] = useDarkMode();

  return (
    <header className="site-header">
      <div className="nav-container">
        <a href="#hero" className="nav-logo">
          Jonel
        </a>
        <nav className="nav-menu">
          <div className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <button className="theme-toggle" onClick={toggleDark}>
              {isDark ? '🌙 Dark' : '☀️ Light'}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
