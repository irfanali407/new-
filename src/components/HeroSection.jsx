import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-5 mix-blend-overlay"></div>
      <div className="absolute top-20 left-10 w-32 h-32 bg-gold/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-gold/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Photo Frame */}
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full p-2 bg-gradient-to-tr from-gold to-dark-slate mx-auto mb-8 shadow-2xl">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-dark-slate relative bg-gray-800">
              {/* Replace with actual image */}
              <img 
                 src="./sar.png" 
                alt="Brother" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-cinzel font-bold mb-4 gold-gradient-text tracking-wider">
            Happy Birthday
          </h1>
          <h2 className="text-2xl md:text-3xl font-cinzel text-white mb-6">
            Best Wishes on Your Special Day
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto font-inter text-lg md:text-xl italic">
            May Allah guide you, protect you, and grant you success in every step of your journey.
          </p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-gray-400 text-sm mb-2 font-inter tracking-widest uppercase">Scroll Down</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-gold rounded-full flex justify-center p-1"
        >
          <div className="w-1.5 h-3 bg-gold rounded-full"></div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
