import React from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';

export const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Marie Dupont',
      role: 'Directrice Financière',
      company: 'TechCorp Cameroun',
      rating: 5,
      testimonial: 'FISCATECH a complètement transformé notre gestion fiscale. L\'équipe est professionnelle et réactive. Vraiment satisfaits !',
      avatar: '👩‍💼',
    },
    {
      id: 2,
      name: 'Jean Baptiste Kenne',
      role: 'Entrepreneur',
      company: 'Kenne Solutions',
      rating: 5,
      testimonial: 'Le service de création de NIU a été très rapide. Ils ont géré tous les documents administratifs pour moi. Parfait !',
      avatar: '👨‍💼',
    },
    {
      id: 3,
      name: 'Fatima Sow',
      role: 'Gérante',
      company: 'Boutique Mode Dakar',
      rating: 5,
      testimonial: 'Notre site web est magnifique et apporte vraiment des clients. Le design et la performance sont au rendez-vous !',
      avatar: '👩‍💻',
    },
    {
      id: 4,
      name: 'Michel Fombi',
      role: 'Directeur Général',
      company: 'PME Groupe Fombi',
      rating: 5,
      testimonial: 'FISCATECH accompagne notre croissance depuis 3 ans. Expertise, professionnalisme et disponibilité sans égal. Recommandé !',
      avatar: '👨‍💻',
    },
    {
      id: 5,
      name: 'Sophie Nkoum',
      role: 'Avocate',
      company: 'Cabinet Nkoum & Associés',
      rating: 5,
      testimonial: 'Les conseils fiscaux m\'ont permis d\'optimiser les déductions de mon cabinet. Très utile et économique !',
      avatar: '👩‍⚖️',
    },
    {
      id: 6,
      name: 'David Talla',
      role: 'Responsable Marketing',
      company: 'E-Commerce Plus',
      rating: 5,
      testimonial: 'La transformation digitale qu\'ils ont menée a augmenté nos ventes de 40%. Merci FISCATECH !',
      avatar: '👨‍🎓',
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const RatingStars = ({ rating }) => (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <FaStar
          key={i}
          size={16}
          className={i < rating ? 'text-yellow-400' : 'text-dark-600'}
        />
      ))}
    </div>
  );

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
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
            Ce Que Disent Nos Clients
          </motion.h2>
          <motion.p
            className="text-dark-300 text-lg max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Des témoignages authentiques de nos clients satisfaits
          </motion.p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="h-full card bg-dark-800/50 border-dark-700 hover:border-accent/50 hover:bg-dark-800/80 p-6 flex flex-col">
                {/* Stars */}
                <div className="mb-4">
                  <RatingStars rating={testimonial.rating} />
                </div>

                {/* Quote */}
                <p className="text-dark-300 text-sm leading-relaxed mb-6 flex-grow italic">
                  "{testimonial.testimonial}"
                </p>

                {/* Divider */}
                <div className="border-t border-dark-700 my-4" />

                {/* Author */}
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <motion.div
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-orange-600 flex items-center justify-center text-xl"
                    whileHover={{ scale: 1.1 }}
                  >
                    {testimonial.avatar}
                  </motion.div>

                  {/* Info */}
                  <div>
                    <h4 className="text-white font-semibold text-sm">{testimonial.name}</h4>
                    <p className="text-dark-400 text-xs">{testimonial.role}</p>
                    <p className="text-dark-500 text-xs">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
