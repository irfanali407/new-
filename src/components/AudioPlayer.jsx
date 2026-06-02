import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Music } from 'lucide-react';
import { motion } from 'framer-motion';

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // We create the audio element once and attach to ref
    // Using a placeholder soft nasheed URL
    audioRef.current = new Audio('../audio.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(error => console.log("Audio play failed:", error));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2, duration: 1 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 glass-panel px-4 py-2 rounded-full"
    >
      <div className="hidden sm:block text-xs font-inter text-gold">
        {isPlaying ? 'Playing Nasheed' : 'Play Nasheed'}
      </div>
      <button 
        onClick={togglePlay}
        className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-black hover:bg-gold-light transition-colors shadow-lg"
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-1" />}
      </button>
      {isPlaying && (
        <div className="absolute -top-1 -right-1 text-gold">
          <Music className="w-4 h-4 animate-bounce" />
        </div>
      )}
    </motion.div>
  );
};

export default AudioPlayer;
