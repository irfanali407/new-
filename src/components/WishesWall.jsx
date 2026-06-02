import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const wishes = [
  { text: "May Allah protect you from all evil and grant you happiness in this world and the hereafter.", author: "Mom & Dad" },
  { text: "Happy birthday to my amazing brother! Wishing you endless success.", author: "Sister" },
  { text: "Barakallahu Fik! May your year be filled with blessings and good health.", author: "Uncle & Aunt" },
  { text: "To the best brother, may Allah's mercy be upon you always. Happy Birthday!", author: "Cousins" },
];

const WishesWall = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-cinzel text-white mb-2">Wall of Blessings</h3>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {wishes.map((wish, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-6 relative group hover:border-gold/50 transition-colors"
            >
              <Heart className="absolute top-4 right-4 w-5 h-5 text-gold/30 group-hover:text-gold transition-colors" />
              <p className="text-gray-200 font-inter italic mb-4 text-lg">"{wish.text}"</p>
              <p className="text-gold font-cinzel font-semibold text-right">- {wish.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WishesWall;
