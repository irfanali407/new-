import React from 'react';
import { motion } from 'framer-motion';

const DuaSection = () => {
  return (
    <section className="py-20 px-4 relative">
      <div className="container mx-auto max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-panel p-8 md:p-12 text-center relative overflow-hidden"
        >
          {/* Decorative corners */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-gold/30 rounded-tl-2xl"></div>
          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-gold/30 rounded-tr-2xl"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-gold/30 rounded-bl-2xl"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-gold/30 rounded-br-2xl"></div>

          <h3 className="text-2xl md:text-3xl font-cinzel text-gold mb-8">A Special Dua For You</h3>
          
          <div className="space-y-8">
            <div>
              <p className="text-3xl md:text-5xl font-arabic leading-loose text-white mb-4" dir="rtl">
                بَارَكَ اللَّهُ لَكَ فِي عُمْرِكَ وَعَمَلِكَ
              </p>
              <p className="text-gray-400 font-inter italic text-sm md:text-base">
                Barakallahu laka fi 'umrika wa 'amalika
              </p>
            </div>
            
            <div className="w-24 h-px bg-gold/50 mx-auto"></div>
            
            <div>
              <p className="text-lg md:text-xl text-gray-200 font-inter">
                "May Allah bless your life and your deeds."
              </p>
              <p className="text-md text-gray-400 mt-2 font-inter">
                (अल्लाह आपकी उम्र और आपके आमाल में बरकत अता फरमाए)
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DuaSection;
