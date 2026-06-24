import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaUsers, FaTrophy, FaRocket, FaSmile, FaClock } from 'react-icons/fa';

export const WhyChooseSection = () => {
  const reasons = [
    {
      id: 1,
      icon: FaTrophy,
      title: 'Expertise Reconnue',
      description: 'Plus de 10 ans d\'expérience en conseil fiscal et services numériques.',
    },
    {
      id: 2,
      icon: FaUsers,
      title: 'Accompagnement Personnalisé',
      description: 'Une équipe dédiée qui prend le temps de comprendre vos besoins spécifiques.',
    },
    {
      id: 3,
      icon: FaRocket,
      title: 'Solutions Modernes',
      description: 'Les dernières technologies et pratiques pour votre transformation digitale.',
    },
    {
      id: 4,
      icon: FaClock,
      title: 'Réactivité',
      description: 'Traitement rapide de vos dossiers et réponses dans les délais impartis.',
    },
    {
      id: 5,
      icon: FaCheckCircle,
      title: 'Disponibilité',
      description: 'Support disponible pour répondre à vos questions et vos urgences.',
    },
    {
      id: 6,
      icon: FaSmile,
      title: 'Satisfaction Client',
      description: 'Un taux de satisfaction clients de 98%, votre réussite est notre priorité.',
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  const CounterItem = ({ number, label }) => {
    const [count, setCount] = React.useState(0);

    React.useEffect(() => {
      const timer = setTimeout(() => {
        if (count < number) {
          setCount(count + Math.ceil(number / 30));
        }
      }, 50);
      return () => clearTimeout(timer);
    }, [count, number]);

    return (
      <div className="text-center">
        <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
          {Math.min(count, number)}+
        </div>
        <p className="text-dark-300">{label}</p>
      </div>
    );
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container-xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Pourquoi Choisir FISCATECH</h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            Une agence de confiance pour accompagner votre croissance
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 py-12 border-t border-b border-dark-700"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants}>
            <CounterItem number={500} label="Clients Satisfaits" />
          </motion.div>
          <motion.div variants={itemVariants}>
            <CounterItem number={1000} label="Projets Réalisés" />
          </motion.div>
          <motion.div variants={itemVariants}>
            <CounterItem number={10} label="Années d'Expérience" />
          </motion.div>
          <motion.div variants={itemVariants}>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">98%</div>
              <p className="text-dark-300">Satisfaction</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Reasons Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.id}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="h-full card bg-dark-800/50 border-dark-700 hover:border-accent/50 hover:bg-dark-800/80 p-6">
                  {/* Icon */}
                  <motion.div
                    className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-orange-600 flex items-center justify-center mb-4"
                    whileHover={{ rotate: 10, scale: 1.2 }}
                  >
                    <Icon className="text-white text-xl" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-accent transition-colors">
                    {reason.title}
                  </h3>

                  {/* Description */}
                  <p className="text-dark-300 text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
