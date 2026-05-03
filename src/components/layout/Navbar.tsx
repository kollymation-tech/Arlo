import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Instagram } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  const closeMenu = () => setIsOpen(false);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="w-full px-4 sm:px-10">
          <div className="flex justify-between items-center py-6 h-auto">
            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-900 pr-4"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>

            {/* Logo */}
            <div className="flex-shrink-0 flex items-center justify-center md:justify-start flex-1 md:flex-none">
              <Link to="/" className="text-xs tracking-[0.3em] font-bold uppercase" onClick={closeMenu}>
                Arlo Boudha
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex flex-1 justify-center items-center space-x-8 text-[10px] tracking-widest uppercase font-medium">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`transition-opacity hover:opacity-50 ${
                    location.pathname === link.path ? 'opacity-100 font-bold' : 'opacity-70'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Cart & Social Icons */}
            <div className="flex items-center space-x-4 md:space-x-6 text-[10px] uppercase tracking-widest font-bold">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hidden md:block transition-opacity hover:opacity-50">
                Instagram
              </a>
              <Link to="/cart" className="relative flex items-center group transition-opacity hover:opacity-50">
                <span className="mr-2">Cart ({totalItems})</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-white border-b border-gray-100"
            >
              <div className="px-4 pt-2 pb-6 space-y-1 shadow-lg">
                {links.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={closeMenu}
                    className={`block px-3 py-4 text-base font-medium tracking-wide uppercase border-b border-gray-50 ${
                      location.pathname === link.path ? 'text-black' : 'text-gray-500'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-4 px-3 flex space-x-4">
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-black">
                    <Instagram size={24} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      {/* Spacer for fixed nav */}
      <div className="h-20" />
    </>
  );
};
