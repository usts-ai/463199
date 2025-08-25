import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaGlobe, FaUser, FaBars, FaTimes } from 'react-icons/fa';
import { Language } from '../../types';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<Language>('fr');
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const languages: Language[] = ['fr', 'pt', 'en'];
    const currentIndex = languages.indexOf(currentLanguage);
    const nextIndex = (currentIndex + 1) % languages.length;
    setCurrentLanguage(languages[nextIndex]);
  };

  return (
    <motion.header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120 }}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <motion.div 
          className="text-2xl font-bold"
          whileHover={{ scale: 1.05 }}
        >
          <span className={`${isScrolled ? 'text-blue-900' : 'text-white'}`}>
            Cap<span className="text-blue-500">Vert</span>Immo
          </span>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {['Accueil', 'Acheter', 'Louer', 'À propos', 'Contact'].map((item) => (
            <motion.a
              key={item}
              href="#"
              className={`font-medium ${
                isScrolled ? 'text-gray-700 hover:text-blue-700' : 'text-white hover:text-blue-200'
              }`}
              whileHover={{ y: -2 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {item}
            </motion.a>
          ))}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <motion.button
            className={`p-2 rounded-full ${
              isScrolled ? 'bg-gray-100 text-blue-900' : 'bg-white/20 text-white'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleLanguage}
          >
            <FaGlobe className="text-lg" />
            <span className="sr-only">Changer de langue</span>
            <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {currentLanguage.toUpperCase()}
            </span>
          </motion.button>
          
          <motion.button
            className={`p-2 rounded-full ${
              isScrolled ? 'bg-gray-100 text-blue-900' : 'bg-white/20 text-white'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaSearch className="text-lg" />
            <span className="sr-only">Rechercher</span>
          </motion.button>
          
          <motion.button
            className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
              isScrolled 
                ? 'bg-blue-700 text-white hover:bg-blue-800' 
                : 'bg-white text-blue-900 hover:bg-blue-50'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaUser />
            <span>Connexion</span>
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <motion.button
            className={`p-2 rounded-full ${
              isScrolled ? 'bg-gray-100 text-blue-900' : 'bg-white/20 text-white'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className={`absolute top-full left-0 w-full bg-white shadow-lg md:hidden ${
          mobileMenuOpen ? 'block' : 'hidden'
        }`}
        initial={{ opacity: 0, height: 0 }}
        animate={{ 
          opacity: mobileMenuOpen ? 1 : 0,
          height: mobileMenuOpen ? 'auto' : 0
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="container mx-auto px-4 py-4">
          <nav className="flex flex-col space-y-4">
            {['Accueil', 'Acheter', 'Louer', 'À propos', 'Contact'].map((item) => (
              <motion.a
                key={item}
                href="#"
                className="text-gray-700 hover:text-blue-700 py-2 border-b border-gray-100"
                whileHover={{ x: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {item}
              </motion.a>
            ))}
          </nav>
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
            <button 
              className="flex items-center space-x-2 text-gray-700"
              onClick={toggleLanguage}
            >
              <FaGlobe />
              <span>{currentLanguage === 'fr' ? 'Français' : currentLanguage === 'pt' ? 'Português' : 'English'}</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-700 text-white">
              <FaUser />
              <span>Connexion</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
};

export default Header;
