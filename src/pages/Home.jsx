import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import BikeShowcase from '../components/BikeShowcase';
import Specifications from '../components/Specifications';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="bg-surface text-on-surface min-h-screen selection:bg-primary-container selection:text-on-primary-container">
      {/* Navigation Menu */}
      <Navbar />

      {/* Hero Header Area */}
      <Hero />

      {/* Feature Grid */}
      <Features />

      {/* Color Showcase Configurator */}
      <BikeShowcase />

      {/* Specification Counter Area */}
      <Specifications />

      {/* Action Masonry Gallery */}
      <Gallery />

      {/* Customer Review Carousel */}
      <Testimonials />

      {/* Book Test Ride Form Panel */}
      <CTA />

      {/* Brand Footer */}
      <Footer />
    </div>
  );
}
