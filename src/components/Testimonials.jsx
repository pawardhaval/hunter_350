import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonialsData } from '../data/bikeData';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const timerRef = useRef(null);

  const slideDelay = 5000; // Auto slide every 5 seconds

  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      handleNext();
    }, slideDelay);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [index]);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (targetIndex) => {
    if (targetIndex === index) return;
    setDirection(targetIndex > index ? 1 : -1);
    setIndex(targetIndex);
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
      },
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
      },
    }),
  };

  const activeTestimonial = testimonialsData[index];

  return (
    <section id="reviews" className="py-24 md:py-32 bg-surface text-on-surface overflow-hidden relative">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary/5 rounded-full filter blur-[120px] pointer-events-none select-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-container/5 rounded-full filter blur-[120px] pointer-events-none select-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-label-caps text-xs text-primary uppercase tracking-[0.2em] mb-3 block"
          >
            Endorsements
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display-xl text-3xl md:text-5xl font-black uppercase tracking-tight text-on-surface"
          >
            Words from the Streets
          </motion.h2>
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[380px] md:min-h-[320px] flex items-center justify-center">
          
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full glass-card p-8 md:p-12 rounded-sm border border-outline-variant/20 flex flex-col md:flex-row gap-8 items-center shadow-2xl relative"
            >
              <Quote className="absolute top-6 right-8 w-24 h-24 text-outline-variant/10 pointer-events-none select-none" />

              {/* Rider Avatar */}
              <div className="relative shrink-0 select-none">
                <img
                  src={activeTestimonial.avatar}
                  alt={activeTestimonial.name}
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-2 border-primary-container"
                />
                <span className="absolute -bottom-2 -right-2 bg-primary-container text-on-primary-container text-[10px] font-label-caps px-2 py-1 uppercase rounded-sm">
                  Verified
                </span>
              </div>

              {/* Review Text */}
              <div className="flex-1 space-y-4 text-center md:text-left">
                {/* Rating */}
                <div className="flex justify-center md:justify-start gap-1">
                  {[...Array(activeTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                
                {/* Review */}
                <p className="font-body-lg text-lg italic text-on-surface leading-relaxed">
                  "{activeTestimonial.text}"
                </p>

                {/* Author Info */}
                <div>
                  <h4 className="font-display-xl text-lg font-black uppercase text-on-surface tracking-wide">
                    {activeTestimonial.name}
                  </h4>
                  <span className="font-label-caps text-xs text-on-surface-variant uppercase">
                    {activeTestimonial.location}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-16 z-20">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-surface-container hover:bg-primary text-on-surface hover:text-on-primary border border-outline-variant/30 hover:border-primary transition-all duration-300 shadow-md cursor-pointer active:scale-90"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-16 z-20">
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-surface-container hover:bg-primary text-on-surface hover:text-on-primary border border-outline-variant/30 hover:border-primary transition-all duration-300 shadow-md cursor-pointer active:scale-90"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonialsData.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => handleDotClick(dotIdx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                dotIdx === index ? 'w-8 bg-primary-container' : 'w-2.5 bg-outline-variant/40 hover:bg-outline-variant'
              }`}
              aria-label={`Go to slide ${dotIdx + 1}`}
            ></button>
          ))}
        </div>

      </div>
    </section>
  );
}
