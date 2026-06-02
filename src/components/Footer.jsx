import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="py-8 relative border-t border-gold/20 overflow-hidden">
      {/* Background motif */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-10"></div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-gray-400 font-inter text-sm md:text-base flex items-center justify-center gap-2">
            Made with <span className="text-red-500 animate-pulse">❤️</span> by Iffu
          </p>
          <p className="text-gray-600 text-xs mt-2 font-inter">
            May Allah bless our bond forever.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
