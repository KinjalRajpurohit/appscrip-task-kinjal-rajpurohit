'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [language, setLanguage] = useState('ENG');

  const selectLang = (lang: string) => {
    setLanguage(lang);
    setIsLangOpen(false);
  };

  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
        <img src="/icons/Logo.svg" alt="Logo" />
      </div>

      {/* Desktop Nav */}
      <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
        <a href="#">Shop</a>
        <a href="#">Skills</a>
        <a href="#">Story</a>
        <a href="#">About</a>
        <a href="#">Contact Us</a>
      </nav>

      {/* Icons & Language */}
      <div className="icons">
        <img src="/icons/search-normal.svg" alt="Search" />
        <img src="/icons/heart.svg" alt="Heart" />
        <img src="/icons/shopping-bag.svg" alt="Cart" />
        <img src="/icons/profile.svg" alt="Profile" />

        {/* Language Selector */}
        <div className="language" onClick={() => setIsLangOpen(!isLangOpen)}>
          <span>{language}</span>
          <img src="/icons/arrow-left.svg" alt="Language Options" />
          <AnimatePresence>
            {isLangOpen && (
              <motion.ul
                className="dropdown"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
              >
                <li onClick={() => selectLang('ENG')}>English</li>
                <li onClick={() => selectLang('HIN')}>Hindi</li>
                <li onClick={() => selectLang('FRA')}>French</li>
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        
      </div>
    </header>
  );
}
