import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaLinkedin, FaWhatsapp, FaPhone, FaEnvelope } from 'react-icons/fa';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FaFacebook, href: '#', label: 'Facebook' },
    { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
    { icon: FaWhatsapp, href: 'https://wa.me/237692205126', label: 'WhatsApp' },
  ];

  const quickLinks = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Services Fiscaux', href: '#services-fiscal' },
    { label: 'Services IT', href: '#services-it' },
    { label: 'Contact', href: '#contact' },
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
    visible: { opacity: 1, y: 0 },
  };

  return (
    <footer className="bg-dark-800 border-t border-dark-700 mt-20">
      <motion.div
        className="container-xl py-12 md:py-16"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-orange-600 flex items-center justify-center font-bold text-white">
                FT
              </div>
              <span className="text-white font-bold">FISCATECH</span>
            </div>
            <p className="text-dark-400 text-sm">Votre partenaire Fiscal & Digital</p>
          </motion.div>

          {/* Services Fiscaux */}
          <motion.div variants={itemVariants}>
            <h4 className="text-white font-semibold mb-4">Services Fiscaux</h4>
            <ul className="space-y-2 text-sm text-dark-400">
              <li><a href="#" className="hover:text-accent transition-colors">Création NIU</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Conseils Fiscaux</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Création d'Entreprise</a></li>
            </ul>
          </motion.div>

          {/* Services IT */}
          <motion.div variants={itemVariants}>
            <h4 className="text-white font-semibold mb-4">Services IT</h4>
            <ul className="space-y-2 text-sm text-dark-400">
              <li><a href="#" className="hover:text-accent transition-colors">Sites Web</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Développement</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Design Graphique</a></li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-dark-400">
              <li className="flex items-center gap-2">
                <FaPhone className="text-accent" size={16} />
                <a href="tel:+237692205126" className="hover:text-accent transition-colors">+237 692 205 126</a>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-accent" size={16} />
                <a href="mailto:fiscatech@gmail.com" className="hover:text-accent transition-colors">fiscatech@gmail.com</a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-dark-700 my-8" />

        {/* Bottom */}
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-4"
          variants={itemVariants}
        >
          <p className="text-dark-400 text-sm text-center md:text-left">
            &copy; {currentYear} FISCATECH. Tous les droits réservés.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link, idx) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={idx}
                  href={link.href}
                  className="text-dark-400 hover:text-accent transition-colors"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={20} />
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};
