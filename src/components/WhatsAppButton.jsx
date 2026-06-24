import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';

export const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/237692205126?text=Bonjour%20FISCATECH%2C%20j%27aimerai%20en%20savoir%20plus%20sur%20vos%20services."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 left-8 p-4 rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 transition-colors duration-300 z-40"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <FaWhatsapp size={28} />
    </motion.a>
  );
};
