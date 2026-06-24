import React from 'react';
import { motion } from 'framer-motion';
import {
  FaGlobe,
  FaFileContract,
  FaPalette,
  FaTools,
  FaCode,
  FaChartLine,
} from 'react-icons/fa';

export const ITServicesSection = () => {
  const services = [
    {
      id: 1,
      title: 'Création de Sites Web',
      description: 'Sites vitrines, institutionnels, e-commerce et applications web professionnels.',
      icon: FaGlobe,
      features: ['Site vitrine', 'Site institutionnel', 'Site e-commerce', 'Applications web'],
    },
    {
      id: 2,
      title: 'Conception Graphique',
      description: 'Flyers, affiches et supports marketing pour votre entreprise.',
      icon: FaFileContract,
      features: ['Flyers publicitaires', 'Affiches promotionnelles', 'Supports marketing'],
    },
    {
      id: 3,
      title: 'Création de Logos',
      description: 'Identité visuelle, branding et charte graphique complète pour votre marque.',
      icon: FaPalette,
      features: ['Identité visuelle', 'Branding', 'Charte graphique'],
    },
    {
      id: 4,
      title: 'Maintenance Informatique',
      description: 'Dépannage, installation logicielle et maintenance préventive de vos systèmes.',
      icon: FaTools,
      features: ['Dépannage', 'Installation logicielle', 'Maintenance préventive', 'Assistance technique'],
    },
    {
      id: 5,
      title: 'Développement d\'Applications',
      description: 'Applications de gestion, solutions métiers et développement sur mesure.',
      icon: FaCode,
      features: ['Applications de gestion', 'Solutions métiers', 'Applications sur mesure'],
    },
    {
      id: 6,
      title: 'Transformation Digitale',
      description: 'Digitalisation des processus, conseil numérique et automatisation.',
      icon: FaChartLine,
      features: ['Digitalisation des processus', 'Conseil numérique', 'Automatisation'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="services-it" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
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
            Nos Services Informatiques
          </motion.h2>
          <motion.p
            className="text-dark-300 text-lg max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Solutions digitales modernes pour transformer votre entreprise
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, idx) => {
            const Icon = service.icon;
            const colors = [
              'from-blue-500 to-cyan-600',
              'from-purple-500 to-pink-600',
              'from-green-500 to-emerald-600',
              'from-red-500 to-orange-600',
              'from-indigo-500 to-blue-600',
              'from-yellow-500 to-orange-600',
            ];
            const color = colors[idx % colors.length];

            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="h-full card bg-gradient-to-br from-dark-800 to-dark-800/50 border-dark-700 hover:border-accent/50 overflow-hidden">
                  {/* Icon Background */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 rounded-full blur-2xl transition-opacity duration-300 -z-10`} />

                  {/* Icon */}
                  <motion.div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4`}
                    whileHover={{ rotate: 12, scale: 1.1 }}
                  >
                    <Icon className="text-white text-2xl" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-dark-300 text-sm mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        className="text-dark-400 text-xs flex items-start gap-2"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <span className={`text-${idx % 2 === 0 ? 'accent' : 'blue'}-400 mt-1`}>•</span>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Hover Line */}
                  <motion.div
                    className={`h-1 w-0 bg-gradient-to-r ${color} group-hover:w-full transition-all duration-300`}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
