import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = ({ onLoadingComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onLoadingComplete();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-dark-slate px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-5xl font-cinzel text-gold mb-6">
          Assalamu Alaikum
        </h1>
        <h2 className="text-2xl md:text-3xl font-cinzel text-white mb-12">
          UNLOCKING SOMETHING SPECIAL... ✨
        </h2>
        
        {/* Loading Bar Container */}
        <div className="w-64 h-2 bg-white/10 rounded-full overflow-hidden mx-auto relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-gold"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default LoadingScreen;
