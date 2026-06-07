import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Calendar, ArrowRight } from 'lucide-react';
import dapperGrey from '../assets/dapper-grey.png';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  
  // Create a subtle parallax effect on the image
  const yParallax = useTransform(scrollY, [0, 800], [0, 250]);
  const scaleParallax = useTransform(scrollY, [0, 800], [1.05, 1.15]);

  const stats = [
    { label: 'DISPLACEMENT', value: '349cc', desc: 'J-Series Engine' },
    { label: 'MAX POWER', value: '20.2 BHP', desc: '@ 6100 RPM' },
    { label: 'MAX TORQUE', value: '27 Nm', desc: '@ 4000 RPM' },
    { label: 'MILEAGE', value: '36+ km/l', desc: 'Estimated' }
  ];

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-screen w-full flex items-center overflow-hidden bg-surface-container-lowest"
    >
      {/* Background Image Container with Parallax */}
      <motion.div
        className="absolute inset-0 z-0 select-none pointer-events-none"
        style={{ y: yParallax, scale: scaleParallax }}
      >
        <img
          src={dapperGrey}
          alt="Royal Enfield Hunter 350 Dapper Grey"
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 hero-gradient"></div>
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-20 flex flex-col justify-between h-[85vh]">
        <div className="max-w-3xl mt-12 md:mt-20">
          <motion.span
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-label-caps text-xs text-primary uppercase tracking-[0.2em] mb-4 block"
          >
            Royal Enfield Hunter 350
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display-xl text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-on-surface leading-none mb-6"
          >
            Meet the <span className="text-primary-container">Urban Rebel</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-body-lg text-lg md:text-xl text-on-surface-variant max-w-xl mb-10 leading-relaxed"
          >
            Agile, stylish, and built for the concrete jungle. Navigate traffic with absolute precision and make a bold statement wherever you ride.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => handleScrollTo('cta')}
              className="bg-primary-container hover:brightness-110 text-on-primary-container px-8 py-4 rounded-sm font-label-caps text-sm uppercase flex items-center justify-center gap-2 transition-all cursor-pointer group shadow-lg shadow-primary-container/20"
            >
              Book Test Ride
              <Calendar className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => handleScrollTo('features')}
              className="border border-outline-variant hover:bg-on-surface/5 text-on-surface px-8 py-4 rounded-sm font-label-caps text-sm uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Explore Features
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-surface-container/60 backdrop-blur-md p-6 rounded-sm border border-outline-variant/30 shadow-2xl mt-8"
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="border-l border-primary/20 pl-4 first:border-l-0">
              <span className="font-label-caps text-[10px] text-on-surface-variant tracking-wider block mb-1">
                {stat.label}
              </span>
              <span className="font-display-xl text-2xl md:text-3xl font-black text-on-surface block">
                {stat.value}
              </span>
              <span className="font-body-md text-xs text-on-surface-variant block">
                {stat.desc}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        onClick={() => handleScrollTo('features')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 cursor-pointer select-none"
      >
        <span className="font-label-caps text-[9px] text-on-surface-variant uppercase tracking-[0.2em]">
          Scroll Down
        </span>
        <ArrowDown className="w-4 h-4 text-primary" />
      </motion.div>
    </section>
  );
}
