import React from 'react';
import { motion } from 'framer-motion';
import {
  FaFileAlt,
  FaSync,
  FaKey,
  FaCertificate,
  FaCalculator,
  FaHandshake,
  FaBuilding,
  FaSearch,
} from 'react-icons/fa';

export const FiscalServicesSection = () => {
  const services = [
    {
      id: 1,
      title: 'Création de NIU',
      description: 'Obtention rapide du Numéro d\'Identification Unique pour les entreprises et entrepreneurs.',
      icon: FaBuilding,
    },
    {
      id: 2,
      title: 'Mise à Jour des Données',
      description: 'Modification et mise à jour de vos informations administratives et fiscales.',
      icon: FaSync,
    },
    {
      id: 3,
      title: 'Réinitialisation de Mot de Passe',
      description: 'Récupération des accès aux plateformes fiscales en ligne rapidement.',
      icon: FaKey,
    },
    {
      id: 4,
      title: 'Génération d\'Attestations',
      description: 'Attestation d\'immatriculation, attestation de conformité fiscale et autres documents.',
      icon: FaCertificate,
    },
    {
      id: 5,
      title: 'Conseils Fiscaux',
      description: 'Optimisation fiscale, changement de centre des impôts, assistance réglementaire.',
      icon: FaCalculator,
    },
    {
      id: 6,
      title: 'Accompagnement Contribuables',
      description: 'Déclarations fiscales, assistance administrative, suivi personnalisé.',
      icon: FaHandshake,
    },
    {
      id: 7,
      title: 'Création d\'Entreprise',
      description: 'Constitution d\'entreprise, formalités administratives, immatriculation complète.',
      icon: FaFileAlt,
    },
    {
      id: 8,
      title: 'Recherche de NIU',
      description: 'Recherche et vérification rapide de numéros d\'identification uniques.',
      icon: FaSearch,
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
    <section id="services-fiscal" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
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
            Nos Services Fiscaux
          </motion.h2>
          <motion.p
            className="text-dark-300 text-lg max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Un accompagnement complet et professionnel pour tous vos besoins fiscaux
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <div className="h-full card bg-dark-800 border-dark-700 hover:border-accent/50 hover:bg-dark-800/80 p-6">
                  {/* Icon */}
                  <motion.div
                    className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-orange-600 flex items-center justify-center mb-4"
                    whileHover={{ rotate: 10, scale: 1.1 }}
                  >
                    <Icon className="text-white text-xl" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-dark-300 text-sm leading-relaxed">
                    {service.description}
                  </p>

                  {/* Hover Effect Line */}
                  <motion.div
                    className="h-1 w-0 bg-gradient-to-r from-accent to-orange-600 mt-4 group-hover:w-full transition-all duration-300"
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
