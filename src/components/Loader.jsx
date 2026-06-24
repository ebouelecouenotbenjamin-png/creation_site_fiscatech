import React from 'react';
import { motion } from 'framer-motion';

export const Loader = ({ isLoading }) => {
  if (!isLoading) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-dark-900 flex items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col items-center gap-6">
        {/* Logo Animation */}
        <motion.div
          className="w-16 h-16 rounded-lg bg-gradient-to-br from-accent to-orange-600 flex items-center justify-center"
          animate={{ scale: [1, 1.2, 1], rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="font-bold text-white text-2xl">FT</span>
        </motion.div>

        {/* Loading Text */}
        <motion.p
          className="text-dark-300 text-sm"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Chargement...
        </motion.p>

        {/* Progress Bar */}
        <div className="w-24 h-1 rounded-full bg-dark-700 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-accent to-orange-600"
            animate={{ width: ['0%', '100%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
};
