import React, { useState } from 'react';
import Confetti from 'react-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift } from 'lucide-react';

const SurpriseSection = () => {
  const [showSurprise, setShowSurprise] = useState(false);
  const [windowDimension, setWindowDimension] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const handleSurprise = () => {
    setShowSurprise(true);
  };

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {showSurprise && (
        <div className="fixed inset-0 z-[60] pointer-events-none">
          <Confetti 
            width={windowDimension.width} 
            height={windowDimension.height} 
            colors={['#d4af37', '#ffd700', '#ffffff', '#0f172a']}
            numberOfPieces={400}
            recycle={false}
          />
        </div>
      )}

      <div className="container mx-auto text-center relative z-10">
        <AnimatePresence mode="wait">
          {!showSurprise ? (
            <motion.div
              key="button"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0, transition: { duration: 0.5 } }}
              className="flex justify-center"
            >
              <button 
                onClick={handleSurprise}
                className="group relative px-8 py-4 bg-gold hover:bg-gold-light text-black font-cinzel font-bold text-xl rounded-full shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_40px_rgba(212,175,55,0.6)] transition-all flex items-center gap-3 overflow-hidden"
              >
                <div className="absolute inset-0 w-full h-full bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></div>
                <Gift className="w-6 h-6 animate-bounce" />
                <span>Click for Surprise</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="surprise"
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="glass-panel p-10 md:p-16 max-w-2xl mx-auto"
            >
              <div className="text-6xl mb-6 animate-float">🎂</div>
              <h3 className="text-3xl md:text-5xl font-cinzel text-gold mb-4">You are amazing!</h3>
              <p className="text-xl text-white font-inter">

On this special day, I wish you a year filled with happiness, success, good health, and unforgettable moments. May every challenge become an opportunity, every effort bring great results, and every day give you a new reason to smile.

May Allah bless you with wisdom, strength, and endless opportunities to achieve your dreams. Keep believing in yourself, stay positive, and continue becoming the incredible person you are meant to be.

Enjoy your birthday to the fullest, make wonderful memories, and have an amazing year ahead. The best is yet to come! ✨🎂

              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SurpriseSection;
