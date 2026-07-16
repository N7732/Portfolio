import React from 'react';
import { Github, ArrowUp, Instagram, Facebook, Linkedin } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 relative border-t-4 border-primary-500">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2">NSHIMYUMUREMYI Olivier</h2>
            <p className="text-gray-400">IT Student & Software Developer</p>
          </div>

          <div className="flex items-center gap-4 md:gap-6 flex-wrap justify-center">
            <a 
              href="https://github.com/N7732" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-colors transform hover:-translate-y-1 duration-300"
              aria-label="GitHub Profile"
            >
              <Github size={24} />
            </a>
            <a 
              href="https://linkedin.com/in/nshimyumuremyi-olivier-8909593a9/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors transform hover:-translate-y-1 duration-300"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={24} />
            </a>
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors transform hover:-translate-y-1 duration-300"
              aria-label="Instagram Profile"
            >
              <Instagram size={24} />
            </a>
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-500 transition-colors transform hover:-translate-y-1 duration-300"
              aria-label="Facebook Profile"
            >
              <Facebook size={24} />
            </a>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} NSHIMYUMUREMYI Olivier. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            Back to top <ArrowUp size={16} />
          </button>
        </div>
      </div>
      
      {/* Decorative subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff11_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none"></div>
    </footer>
  );
};

export default Footer;
