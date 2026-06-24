import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

export const FAQSection = () => {
  const [openId, setOpenId] = useState(null);

  const faqs = [
    {
      id: 1,
      question: 'Comment obtenir un NIU ?',
      answer: 'Le NIU (Numéro d\'Identification Unique) est obtenu auprès des autorités fiscales. FISCATECH gère l\'ensemble du processus administratif pour vous. Nous préparons les dossiers, les soumettons et suivons votre demande jusqu\'à l\'obtention. Le délai est généralement de 5 à 10 jours ouvrables.',
    },
    {
      id: 2,
      question: 'Quels documents sont nécessaires ?',
      answer: 'Les documents dépendent de votre situation : pour une entreprise, nous demandons l\'acte de constitution, les statuts, un justificatif de domicile, une photocopie d\'une pièce d\'identité du gérant. Pour les particuliers, seule une pièce d\'identité suffit généralement. Notre équipe vous guide pour constituer votre dossier complet.',
    },
    {
      id: 3,
      question: 'Combien coûte un site web ?',
      answer: 'Le prix d\'un site web dépend de sa complexité et de ses fonctionnalités. Un site vitrine démarre à partir de 1 500 000 FCFA. Un e-commerce peut coûter entre 3 000 000 et 10 000 000 FCFA selon vos besoins. Nous proposons des devis personnalisés après analyse de votre projet.',
    },
    {
      id: 4,
      question: 'Quels sont les délais ?',
      answer: 'Les délais varient selon le service : NIU (5-10 jours), Site web (2-4 semaines pour un site vitrine, 4-8 semaines pour un e-commerce), Logo et branding (2-3 semaines). Nous définissons ensemble un calendrier réaliste lors de la phase de proposition.',
    },
    {
      id: 5,
      question: 'Comment demander un accompagnement ?',
      answer: 'Contactez-nous via le formulaire de contact ci-dessous, par téléphone (+237 692 205 126) ou WhatsApp. Nous vous répondrons rapidement et fixerons un rendez-vous pour discuter de vos besoins en détail. Consultation initiale gratuite pour évaluer votre situation.',
    },
    {
      id: 6,
      question: 'Offrez-vous un support après la mise en place ?',
      answer: 'Oui, nous offrons un support complet. Après la réalisation de votre projet, nous proposons des contrats de maintenance et d\'assistance technique. Les clients bénéficient d\'une garantie de 3 mois et d\'une disponibilité continue pour les corrections.',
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
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container-xl max-w-3xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            Questions Fréquentes
          </motion.h2>
          <motion.p
            className="text-dark-300 text-lg"
            variants={itemVariants}
          >
            Les réponses à vos questions les plus courantes
          </motion.p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {faqs.map((faq) => (
            <motion.div
              key={faq.id}
              variants={itemVariants}
              className="border border-dark-700 rounded-lg overflow-hidden hover:border-accent/50 transition-colors duration-300"
            >
              {/* Question */}
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between p-6 bg-dark-800/50 hover:bg-dark-800/80 transition-colors duration-300"
              >
                <h3 className="text-lg font-semibold text-white text-left group-hover:text-accent">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: openId === faq.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 ml-4"
                >
                  <FaChevronDown className="text-accent" size={20} />
                </motion.div>
              </button>

              {/* Answer */}
              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 bg-dark-800/30 border-t border-dark-700 text-dark-300 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-dark-400 mb-4">Vous avez d\'autres questions ?</p>
          <motion.a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-accent text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Nous contacter
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
