import React from 'react';
import Logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-white text-black py-8">
      <div className="max-w-4xl mx-auto px-2 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        
        {/* Logo and Brand */}
        <div className="flex items-center space-x-2">
          <img src={Logo} alt="PawJimmy Logo" className="w-15 h-15 object-cover" />
          <span className="font-bold text-xl">PawJimmy</span>
        </div>

        

        {/* Social / Copyright */}
        <div className="text-sm text-black/80">
          © {new Date().getFullYear()} PawJimmy. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;