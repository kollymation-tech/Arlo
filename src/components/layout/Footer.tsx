import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, Mail, Phone } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="px-4 sm:px-10 py-6 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center bg-white text-black space-y-6 md:space-y-0 text-[10px] uppercase tracking-widest">
      <div className="flex flex-col md:flex-row md:space-x-12 space-y-4 md:space-y-0 text-center md:text-left">
        <div className="space-y-1">
          <p className="text-[9px] text-gray-400">Location</p>
          <p className="font-bold">Boudha, Kathmandu</p>
        </div>
        <div className="space-y-1">
          <p className="text-[9px] text-gray-400">Inquiries</p>
          <p className="font-bold underline">hello@arloboudha.com</p>
        </div>
        <div className="space-y-1">
          <p className="text-[9px] text-gray-400">Social</p>
          <p className="font-bold">Instagram / FB</p>
        </div>
      </div>
      <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 font-bold">
        <Link to="/shop" className="hover:opacity-50 transition-opacity">Shop</Link>
        <Link to="/about" className="hover:opacity-50 transition-opacity">About</Link>
        <span>Privacy Policy</span>
        <span>Terms & Conditions</span>
        <span className="opacity-30">© {new Date().getFullYear()} Arlo Boudha</span>
      </div>
    </footer>
  );
};
