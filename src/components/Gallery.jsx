import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

import dapperGrey from '../assets/dapper-grey.png';
import dapperWhite from '../assets/dapper-white.png';
import rebelBlue from '../assets/rebel-blue.png';
import rebelRed from '../assets/rebel-red.png';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryItems = [
    {
      src: dapperGrey,
      title: 'Urban Explorer',
      category: 'Dapper Grey',
      size: 'md:col-span-1 md:row-span-2 h-[350px] md:h-[620px]',
    },
    {
      src: rebelBlue,
      title: 'City Carver',
      category: 'Rebel Blue',
      size: 'md:col-span-1 h-[290px]',
    },
    {
      src: rebelRed,
      title: 'Street Performance',
      category: 'Rebel Red',
      size: 'md:col-span-1 h-[290px]',
    },
    {
      src: dapperWhite,
      title: 'Concrete Cruiser',
      category: 'Dapper White',
      size: 'md:col-span-2 h-[300px]',
    },
  ];

  return (
    <section id="gallery" className="py-24 md:py-32 bg-surface-container-lowest text-on-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-label-caps text-xs text-primary uppercase tracking-[0.2em] mb-3 block"
          >
            In Action
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display-xl text-3xl md:text-5xl font-black uppercase tracking-tight text-on-surface mb-4"
          >
            In Its Natural Habitat
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-body-md text-base text-on-surface-variant max-w-md mx-auto"
          >
            Captured on the streets, showing off raw styling and aggressive presence.
          </motion.p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => setSelectedImage(item)}
              className={`${item.size} relative rounded-sm overflow-hidden group cursor-pointer border border-outline-variant/10 bg-surface-container/30`}
            >
              {/* Image */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
              />

              {/* Glassmorphic Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300"></div>

              {/* Hover Zoom Action Indicator */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-sm bg-surface/80 backdrop-blur-md flex items-center justify-center border border-outline-variant/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="w-4 h-4 text-on-surface" />
              </div>

              {/* Text Meta Content */}
              <div className="absolute bottom-6 left-6 z-10">
                <span className="font-label-caps text-[10px] text-primary uppercase tracking-wider block mb-1">
                  {item.category}
                </span>
                <h3 className="font-display-xl text-lg font-black uppercase text-on-surface tracking-wide">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Image Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 bg-surface-container-lowest/95 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-12"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 p-2 rounded-sm bg-surface-container hover:bg-primary-container text-on-surface hover:text-on-primary-container border border-outline-variant/30 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Lightbox Canvas Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', damping: 25 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-5xl max-h-[85vh] w-full flex flex-col items-center justify-center"
              >
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="max-w-full max-h-[75vh] object-contain rounded-sm select-none drop-shadow-2xl"
                />
                
                <div className="text-center mt-6">
                  <span className="font-label-caps text-xs text-primary uppercase tracking-widest block mb-1">
                    {selectedImage.category}
                  </span>
                  <h4 className="font-display-xl text-2xl font-black uppercase text-on-surface">
                    {selectedImage.title}
                  </h4>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
