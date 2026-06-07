import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import dapperGrey from '../assets/dapper-grey.png';
import { technicalSpecs } from '../data/bikeData';

// Custom Count Up component using React and viewport detection
function StatCounter({ targetValue }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const target = parseFloat(targetValue);
  const isFloat = targetValue.toString().includes('.');

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 1500; // Count duration in ms
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad
      const easeProgress = progress * (2 - progress);
      const currentVal = start + (target - start) * easeProgress;

      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {isFloat ? count.toFixed(2) : Math.floor(count)}
    </span>
  );
}

export default function Specifications() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  // Separate specs into main grid and floating specs
  const gridSpecs = technicalSpecs.slice(0, 5); // Displacement, Max Power, Max Torque, Transmission, Fuel Tank
  
  return (
    <section
      id="specs"
      ref={containerRef}
      className="py-24 md:py-32 bg-surface text-on-surface border-t border-outline-variant/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Specifications Data Grid (Left Column) */}
        <div className="w-full lg:w-1/2">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-label-caps text-xs text-primary uppercase tracking-[0.2em] mb-3 block"
          >
            The Blueprint
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display-xl text-3xl md:text-5xl font-black uppercase tracking-tight text-on-surface mb-12"
          >
            Technical Superiority
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-12 border-t border-outline-variant/20 pt-10">
            {gridSpecs.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index + 0.2 }}
                className="space-y-1 border-b border-outline-variant/10 pb-4"
              >
                <span className="font-label-caps text-xs text-on-surface-variant uppercase tracking-wider block">
                  {spec.label}
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display-xl text-3xl md:text-4xl font-black text-on-surface">
                    <StatCounter targetValue={spec.value} />
                  </span>
                  <span className="font-display-xl text-lg text-primary-container font-bold uppercase">
                    {spec.unit}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Blueprint Visual Showcase (Right Column) */}
        <div className="w-full lg:w-1/2 relative flex justify-center items-center">
          
          {/* Circular machined outline background */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="aspect-square w-full max-w-[420px] rounded-full border border-outline-variant/20 flex items-center justify-center p-8 relative bg-surface-container/20 group overflow-hidden"
          >
            <motion.img
              initial={{ scale: 0.9, rotate: -3 }}
              animate={isInView ? { scale: 1, rotate: 0 } : {}}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.8 }}
              src={dapperGrey}
              alt="Royal Enfield Hunter Blueprint"
              className="w-full h-auto object-contain z-10 transition-transform duration-500"
            />
            
            <div className="absolute inset-0 bg-primary-container/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </motion.div>

          {/* Floating Spec Chip 1 (Seat Height) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute -bottom-2 -right-2 md:bottom-4 md:right-4 glass-card px-6 py-4 rounded-sm border-primary/20 shadow-2xl z-20"
          >
            <span className="font-label-caps text-[10px] text-primary uppercase tracking-wider block">
              Seat Height
            </span>
            <span className="font-display-xl text-2xl font-black text-on-surface">800 mm</span>
          </motion.div>

          {/* Floating Spec Chip 2 (Kerb Weight) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute -top-2 -left-2 md:top-4 md:left-4 glass-card px-6 py-4 rounded-sm border-primary/20 shadow-2xl z-20"
          >
            <span className="font-label-caps text-[10px] text-primary uppercase tracking-wider block">
              Kerb Weight
            </span>
            <span className="font-display-xl text-2xl font-black text-on-surface">181 kg</span>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
