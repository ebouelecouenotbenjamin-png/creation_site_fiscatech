import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa';

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'fiscal',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulating form submission
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', phone: '', email: '', service: 'fiscal', message: '' });
      setSubmitted(false);
    }, 3000);
  };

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

  const contactInfo = [
    {
      id: 1,
      icon: FaPhone,
      title: 'Téléphone',
      value: '+237 692 205 126',
      href: 'tel:+237692205126',
      color: 'from-blue-500 to-blue-600',
    },
    {
      id: 2,
      icon: FaEnvelope,
      title: 'Email',
      value: 'fiscatech@gmail.com',
      href: 'mailto:fiscatech@gmail.com',
      color: 'from-purple-500 to-purple-600',
    },
    {
      id: 3,
      icon: FaWhatsapp,
      title: 'WhatsApp',
      value: '+237 692 205 126',
      href: 'https://wa.me/237692205126',
      color: 'from-green-500 to-green-600',
    },
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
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
            Nous Contacter
          </motion.h2>
          <motion.p
            className="text-dark-300 text-lg max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Avez-vous une question ? Nous sommes ici pour vous aider. Contactez-nous dès maintenant.
          </motion.p>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info */}
          <motion.div
            className="lg:col-span-1 space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={info.id}
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                  className="group"
                >
                  <a href={info.href} target="_blank" rel="noopener noreferrer">
                    <div className="card bg-dark-800/50 border-dark-700 hover:border-accent/50 p-6">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${info.color} flex items-center justify-center mb-4`}>
                        <Icon className="text-white text-xl" />
                      </div>
                      <h3 className="text-white font-semibold mb-2 group-hover:text-accent transition-colors">
                        {info.title}
                      </h3>
                      <p className="text-dark-300 text-sm">{info.value}</p>
                    </div>
                  </a>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-2"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.form
              onSubmit={handleSubmit}
              className="card bg-dark-800/50 border-dark-700 hover:border-accent/50 p-8"
              variants={itemVariants}
            >
              {/* Success Message */}
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400 text-sm"
                >
                  ✓ Merci ! Votre message a été reçu. Nous vous recontacterons rapidement.
                </motion.div>
              )}

              {/* Form Grid */}
              <div className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-white text-sm font-semibold mb-2">Votre Nom</label>
                  <motion.input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-colors duration-300"
                    placeholder="Jean Dupont"
                    whileFocus={{ scale: 1.02 }}
                  />
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white text-sm font-semibold mb-2">Téléphone</label>
                    <motion.input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-colors duration-300"
                      placeholder="+237 6XX XXX XXX"
                      whileFocus={{ scale: 1.02 }}
                    />
                  </div>
                  <div>
                    <label className="block text-white text-sm font-semibold mb-2">Email</label>
                    <motion.input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-colors duration-300"
                      placeholder="vous@exemple.com"
                      whileFocus={{ scale: 1.02 }}
                    />
                  </div>
                </div>

                {/* Service */}
                <div>
                  <label className="block text-white text-sm font-semibold mb-2">Service Souhaité</label>
                  <motion.select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-colors duration-300"
                    whileFocus={{ scale: 1.02 }}
                  >
                    <option value="fiscal">Service Fiscal</option>
                    <option value="it">Service Informatique</option>
                    <option value="both">Les deux services</option>
                    <option value="other">Autre</option>
                  </motion.select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-white text-sm font-semibold mb-2">Message</label>
                  <motion.textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-colors duration-300 resize-none"
                    placeholder="Décrivez votre besoin..."
                    whileFocus={{ scale: 1.02 }}
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="w-full px-6 py-3 bg-accent text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Envoyer le Message
                </motion.button>
              </div>
            </motion.form>
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <motion.div
          className="card bg-dark-800/50 border-dark-700 p-8 text-center overflow-hidden"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <FaMapMarkerAlt className="text-accent text-2xl" />
            <h3 className="text-2xl font-bold text-white">Notre Localisation</h3>
          </div>
          <p className="text-dark-300">
            Basée au Cameroun, FISCATECH opère dans toute la région pour servir ses clients localement et internationalement.
          </p>
          <p className="text-accent font-semibold mt-4">Disponible partout au Cameroun</p>
        </motion.div>
      </div>
    </section>
  );
};
