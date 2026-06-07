import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { bikeColors } from '../data/bikeData';

export default function BikeShowcase() {
  const [activeColor, setActiveColor] = useState(bikeColors[3]); // Default to Grey

  return (
    <section id="colors" className="py-24 bg-surface-container-low overflow-hidden text-on-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-label-caps text-xs text-primary uppercase tracking-[0.2em] mb-3 block"
          >
            Customization
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display-xl text-3xl md:text-5xl font-black uppercase tracking-tight text-on-surface mb-4"
          >
            Choose Your Identity
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body-md text-base text-on-surface-variant max-w-lg mx-auto"
          >
            Express yourself. Match your urban riding character with four premium colorways built to turn heads.
          </motion.p>
        </div>

        {/* Color Configurator Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Config Controls (Left Column) */}
          <div className="lg:col-span-4 flex flex-col justify-center gap-8 order-2 lg:order-1">
            <div className="space-y-4">
              <span className="font-label-caps text-xs text-on-surface-variant uppercase tracking-wider block">
                Selected Variant
              </span>
              <h3 className="font-display-xl text-3xl font-black uppercase text-on-surface tracking-tighter">
                {activeColor.name}
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                Featuring an premium, high-impact finish designed to hold up to the grit of the city streets. Includes bespoke fuel tank decals and coordinating side covers.
              </p>
            </div>

            {/* Selection Buttons */}
            <div className="grid grid-cols-2 gap-4">
              {bikeColors.map((color) => {
                const isActive = color.id === activeColor.id;
                return (
                  <button
                    key={color.id}
                    onClick={() => setActiveColor(color)}
                    className={`flex items-center gap-3 p-4 rounded-sm border transition-all cursor-pointer text-left ${
                      isActive
                        ? 'border-primary-container bg-primary/5 shadow-lg'
                        : 'border-outline-variant/30 hover:border-outline/50 bg-transparent'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-on-surface/20 shrink-0"
                      style={{ backgroundColor: color.hex }}
                    ></span>
                    <span className="font-label-caps text-xs uppercase text-on-surface">
                      {color.name}
                    </span>
                  </button>
                );
              })}
            </div>
            
            <div className="pt-4">
              <button
                onClick={() => {
                  const element = document.getElementById('cta');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full bg-primary-container hover:brightness-110 text-on-primary-container font-label-caps text-xs py-4 rounded-sm uppercase tracking-wider transition-all shadow-md shadow-primary-container/20 cursor-pointer"
              >
                Inquire About {activeColor.name}
              </button>
            </div>
          </div>

          {/* Interactive Showcase Image Canvas (Right Column) */}
          <div className="lg:col-span-8 relative flex items-center justify-center min-h-[300px] md:min-h-[450px] bg-surface-container/30 border border-outline-variant/20 rounded-sm overflow-hidden p-6 order-1 lg:order-2">
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-surface-container-lowest opacity-40"></div>
            
            {/* Ambient Back Glow representing color scheme */}
            <div
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full filter blur-[100px] opacity-10 transition-colors duration-1000 ${activeColor.bgClass}`}
            ></div>

            {/* Image Transition Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeColor.id}
                initial={{ opacity: 0, scale: 0.95, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95, x: -20 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full relative z-10 flex items-center justify-center select-none"
              >
                <img
                  src={activeColor.image}
                  alt={`Royal Enfield Hunter 350 ${activeColor.name}`}
                  className="max-h-[250px] md:max-h-[400px] w-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
                />
              </motion.div>
            </AnimatePresence>

            {/* Floating configuration watermark */}
            <span className="absolute bottom-4 right-6 font-label-caps text-[10px] text-on-surface-variant/40 tracking-[0.2em] uppercase select-none">
              Configurator / V350
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
