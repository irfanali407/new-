import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight } from 'lucide-react';

const PasswordScreen = ({ onAccessGranted }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const correctPassword = 'nafisa'; // Simplified password

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.toLowerCase() === correctPassword) {
      onAccessGranted();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-dark-slate px-4">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-panel p-8 sm:p-12 w-full max-w-md relative z-10 text-center"
      >
        <div className="mb-8 flex justify-center">
          <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center">
            <Lock className="w-8 h-8 text-gold" />
          </div>
        </div>
        
        <h2 className="text-3xl mb-2 gold-gradient-text">Private Celebration</h2>
        <p className="text-gray-300 mb-8 font-inter text-sm">Please enter the password to enter</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className={`w-full bg-black/40 border ${error ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-gold transition-colors font-inter`}
            />
            {error && (
              <motion.p 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-red-400 text-xs absolute -bottom-6 left-0 w-full"
              >
                Oops! Cake says that's not the password.
              </motion.p>
            )} 
</div>

         
          
          <button
            type="submit"
            className="w-full bg-gold hover:bg-gold-light text-black font-semibold rounded-xl px-4 py-3 transition-colors flex items-center justify-center gap-2 group"
          >
            Enter 
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </motion.div>
    </div>
  
);
};

export default PasswordScreen;
