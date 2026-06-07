import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { bikeFeatures } from '../data/bikeData';

export default function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80 } },
  };

  return (
    <section id="features" className="py-24 md:py-32 bg-surface text-on-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-6">
          <div className="max-w-xl">
            <motion.span
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="font-label-caps text-xs text-primary uppercase tracking-[0.2em] mb-3 block"
            >
              Performance & Style
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display-xl text-3xl md:text-5xl font-black uppercase tracking-tight text-on-surface"
            >
              Engineered for the City
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body-md text-base text-on-surface-variant max-w-sm leading-relaxed"
          >
            Every single component on the Hunter 350 has been designed to make city maneuvers effortless, responsive, and styled to perfection.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {bikeFeatures.map((feature, index) => {
            // Retrieve icon dynamically from Lucide library
            const IconComponent = Icons[feature.icon] || Icons.HelpCircle;
            
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -6, borderColor: 'rgba(227, 24, 55, 0.4)' }}
                className="glass-card p-8 rounded-sm transition-all duration-300 border border-outline-variant/20 hover:shadow-2xl hover:shadow-primary/5 group"
              >
                <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary-container/20 transition-colors duration-300">
                  <IconComponent className="w-6 h-6 text-primary group-hover:text-primary-container transition-colors duration-300" />
                </div>
                <h3 className="font-headline-md text-xl font-bold uppercase tracking-wide text-on-surface mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
