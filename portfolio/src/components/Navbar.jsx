import React, { useState, useEffect } from 'react';
import { Moon, Sun, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header>
      <div className="logo">Sagar<span>.</span></div>
      <nav className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About me</a>
        <a href="#services">Services</a>
        <a href="#work">My Work</a>
        <a href="#contact">Contact me</a>
      </nav>
      <div className="actions">
        {theme === 'light' ? (
          <Moon className="moon-icon" size={24} onClick={toggleTheme} />
        ) : (
          <Sun className="moon-icon" size={24} onClick={toggleTheme} style={{ color: '#fbbf24' }} />
        )}
        <a href="#contact" className="contact-btn">Contact <ArrowUpRight size={16} /></a>
      </div>
    </header>
  );
}
