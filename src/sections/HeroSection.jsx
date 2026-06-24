import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

export const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const floatingVariants = {
    float: {
      y: [0, -20, 0],
      transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
    },
  };

  return (
    <section id="hero" className="relative min-h-screen pt-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container-xl grid grid-cols-1 md:grid-cols-2 items-center gap-12 py-20">
        {/* Left Content */}
        <motion.div
          className="flex flex-col gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Main Title */}
          <motion.div variants={itemVariants}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              FIS
              <span className="gradient-text">CAT</span>
              ECH
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.h2
            className="text-xl md:text-2xl text-accent font-semibold"
            variants={itemVariants}
          >
            Votre partenaire Fiscal & Digital
          </motion.h2>

          {/* Description */}
          <motion.p
            className="text-dark-300 text-lg md:text-xl leading-relaxed max-w-2xl"
            variants={itemVariants}
          >
            Nous accompagnons particuliers, entrepreneurs et PME dans leurs démarches fiscales ainsi que dans leur transformation numérique. Solutions sur mesure, expertise reconnue, accompagnement personnalisé.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 pt-4"
            variants={itemVariants}
          >
            <motion.a
              href="#services-choice"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors duration-300 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir nos services
              <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-dark-400 text-dark-300 rounded-lg font-semibold hover:border-accent hover:text-accent transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Nous contacter
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Illustration */}
        <motion.div
          className="hidden md:flex justify-center items-center"
          variants={floatingVariants}
          animate="float"
        >
          <div className="relative w-full h-96 flex items-center justify-center">
            {/* Outer Circle */}
            <motion.div
              className="absolute w-80 h-80 border-2 border-accent/20 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />

            {/* Middle Circle */}
            <motion.div
              className="absolute w-64 h-64 border-2 border-accent/40 rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            />

            {/* Center Circle with Icon */}
            <motion.div
              className="relative w-48 h-48 rounded-full bg-gradient-to-br from-accent/20 to-orange-500/20 border-2 border-accent/60 flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-center">
                <div className="text-5xl mb-4">💼</div>
                <p className="text-white font-semibold text-sm">Fiscal + Digital</p>
              </div>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              className="absolute top-0 left-0 w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center text-2xl"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              📊
            </motion.div>

            <motion.div
              className="absolute top-0 right-0 w-16 h-16 bg-orange-500/20 rounded-lg flex items-center justify-center text-2xl"
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 3, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              💻
            </motion.div>

            <motion.div
              className="absolute bottom-0 left-1/4 w-16 h-16 bg-accent/30 rounded-lg flex items-center justify-center text-2xl"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
            >
              🔒
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2 text-dark-400">
          <p className="text-sm">Scroll pour découvrir</p>
          <div className="w-6 h-10 border-2 border-dark-400 rounded-full flex justify-center">
            <motion.div
              className="w-1 h-2 bg-accent rounded-full mt-2"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};
