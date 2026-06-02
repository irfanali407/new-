import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const SpecialMessage = () => {
  const fullText ="May Allah bless you with happiness, success, and good health. Always value the people who care about you, especially your family. Your sister may annoy you sometimes, but she will always be one of your biggest supporters. 😄✨Have a wonderful year ahead! 🤲";
const [displayedText, setDisplayedText] = useState("");

  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.5, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
      let i = 0;
      const interval = setInterval(() => {
        setDisplayedText(fullText.substring(0, i + 1));
        i++;
        if (i >= fullText.length) {
          clearInterval(interval);
        }
      }, 50); // Speed of typing
      return () => clearInterval(interval);
    }
  }, [inView, controls]);

  return (
    <section className="py-20 px-4 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/10 via-dark-slate to-dark-slate">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div 
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, scale: 0.9 },
            visible: { opacity: 1, scale: 1, transition: { duration: 0.8 } }
          }}
          className="glass-panel p-10 md:p-16 relative"
        >
          {/* Quote marks */}
          <div className="absolute top-4 left-6 text-6xl text-gold/20 font-serif">"</div>
          <div className="absolute bottom-[-10px] right-6 text-6xl text-gold/20 font-serif">"</div>
          
          <h3 className="text-2xl font-cinzel text-gold mb-8">A Few Words for You</h3>
          
          <div className="min-h-[150px] flex items-center justify-center">
            <p className="text-xl md:text-2xl text-gray-200 font-inter leading-relaxed italic">
              {displayedText}
              <motion.span 
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block w-1 h-6 bg-gold ml-1 translate-y-1"
              />
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SpecialMessage;
