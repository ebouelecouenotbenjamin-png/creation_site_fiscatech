import React from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaLightbulb, FaToolbox, FaHeartbeat } from 'react-icons/fa';

export const ProcessSection = () => {
  const steps = [
    {
      id: 1,
      title: 'Analyse du Besoin',
      description: 'Nous étudions en détail votre situation et vos objectifs pour proposer la meilleure solution.',
      icon: FaSearch,
      number: '01',
    },
    {
      id: 2,
      title: 'Proposition Adaptée',
      description: 'Nous définissons un plan d\'action personnalisé répondant exactement à vos besoins.',
      icon: FaLightbulb,
      number: '02',
    },
    {
      id: 3,
      title: 'Réalisation',
      description: 'Exécution professionnelle de votre projet ou de votre démarche administrative.',
      icon: FaToolbox,
      number: '03',
    },
    {
      id: 4,
      title: 'Suivi Continu',
      description: 'Accompagnement et support continu pour garantir votre satisfaction et succès.',
      icon: FaHeartbeat,
      number: '04',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="process" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container-xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            Notre Processus de Travail
          </motion.h2>
          <motion.p
            className="text-dark-300 text-lg max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Une méthodologie éprouvée pour garantir votre succès
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-accent/0 via-accent to-accent/0" />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  variants={itemVariants}
                  className="relative group"
                >
                  {/* Card */}
                  <div className="card bg-dark-800/50 border-dark-700 hover:border-accent/50 hover:bg-dark-800/80 p-6 text-center h-full flex flex-col justify-between relative z-10">
                    {/* Step Number */}
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                      <motion.div
                        className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-orange-600 flex items-center justify-center text-white font-bold text-xl border-4 border-dark-900"
                        whileHover={{ scale: 1.1 }}
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 2, delay: idx * 0.2, repeat: Infinity }}
                      >
                        {step.number}
                      </motion.div>
                    </div>

                    {/* Icon */}
                    <motion.div
                      className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-orange-600 flex items-center justify-center mx-auto mb-6 mt-4"
                      whileHover={{ rotate: 12, scale: 1.1 }}
                    >
                      <Icon className="text-white text-xl" />
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-white mb-3 group-hover:text-accent transition-colors">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-dark-300 text-sm leading-relaxed flex-grow">
                      {step.description}
                    </p>

                    {/* Arrow (hidden on last item) */}
                    {idx < steps.length - 1 && (
                      <motion.div
                        className="hidden lg:block absolute -right-12 top-24 text-accent text-2xl"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.2 }}
                      >
                        →
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
