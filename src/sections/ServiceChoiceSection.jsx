import React from 'react';
import { motion } from 'framer-motion';
import { FaFileInvoice, FaCode } from 'react-icons/fa';
import { FaArrowRight } from 'react-icons/fa';

export const ServiceChoiceSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const services = [
    {
      id: 1,
      title: 'Fiscalité & Accompagnement Fiscal',
      description: 'Simplifiez toutes vos démarches fiscales grâce à l\'expertise FISCATECH. De la création de NIU à l\'optimisation fiscale, nous vous accompagnons à chaque étape.',
      icon: FaFileInvoice,
      color: 'from-accent to-orange-600',
      href: '#services-fiscal',
      ctaText: 'Explorer les services fiscaux',
    },
    {
      id: 2,
      title: 'Services Informatiques & Digitaux',
      description: 'Développez votre présence numérique grâce à nos solutions digitales sur mesure. Sites web, applications, branding et maintenance informatique.',
      icon: FaCode,
      color: 'from-blue-500 to-cyan-600',
      href: '#services-it',
      ctaText: 'Explorer les services informatiques',
    },
  ];

  return (
    <section id="services-choice" className="py-20 relative overflow-hidden">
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
          <motion.h2 className="section-title" variants={cardVariants}>
            Nos Domaines d'Expertise
          </motion.h2>
          <motion.p
            className="text-dark-300 text-lg max-w-2xl mx-auto"
            variants={cardVariants}
          >
            Choisissez le service qui répond à vos besoins
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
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
                variants={cardVariants}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="relative h-full overflow-hidden rounded-2xl border border-dark-700 bg-dark-800/50 p-8 md:p-10 hover:border-accent/50 transition-all duration-300">
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br ${service.color} transition-opacity duration-300 -z-10`} />

                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Icon className="text-white text-3xl" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-dark-300 text-lg mb-8 leading-relaxed">
                    {service.description}
                  </p>

                  {/* CTA Button */}
                  <motion.a
                    href={service.href}
                    className="inline-flex items-center gap-2 text-accent font-semibold group/btn hover:gap-3 transition-all duration-300"
                    whileHover={{ x: 5 }}
                  >
                    {service.ctaText}
                    <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                  </motion.a>

                  {/* Decorative Element */}
                  <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 rounded-full blur-3xl transition-opacity duration-300 -z-10`} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
