import React from 'react';
import { motion } from 'framer-motion';

const memories = [
  { year: "2005", title: "The Day You Arrived", desc: "A special day when our family was blessed with you." },
  { year: "2010", title: "First Day of School", desc: "Walking you to school holding hands." },
  { year: "2015", title: "Graduation", desc: "Seeing you grow and achieve your goals." },
  { year: "2023", title: "Together Always", desc: "No matter how much we grow, always brothers." },
];

const MemoryTimeline = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-cinzel text-white mb-2">Journey of Love</h3>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full"></div>
        </div>

        <div className="relative border-l-2 border-gold/30 ml-4 md:ml-0 md:border-none">
          {/* Central Line for desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gold/30 -translate-x-1/2"></div>
          
          {memories.map((memory, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`mb-12 relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-9px] md:left-1/2 top-0 w-4 h-4 rounded-full bg-gold border-4 border-dark-slate md:-translate-x-1/2 z-10 shadow-[0_0_10px_#d4af37]"></div>
              
              <div className="w-full md:w-1/2 pl-8 md:pl-0 md:px-8">
                <div className={`glass-panel p-6 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                  <span className="inline-block px-3 py-1 bg-gold/20 text-gold rounded-full text-sm font-bold mb-3 border border-gold/30">
                    {memory.year}
                  </span>
                  <h4 className="text-xl font-cinzel text-white mb-2">{memory.title}</h4>
                  <p className="text-gray-400 font-inter text-sm">{memory.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemoryTimeline;
