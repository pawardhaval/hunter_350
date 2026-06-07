import React, { useState, useEffect } from 'react';
import { Menu, X, Bike } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      setIsMobileMenuOpen(false);
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'Features', id: 'features' },
    { label: 'Colors', id: 'colors' },
    { label: 'Specs', id: 'specs' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Reviews', id: 'reviews' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-surface/90 backdrop-blur-xl py-4 border-b border-outline-variant/30'
          : 'bg-transparent py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-2 group"
        >
          <Bike className="w-8 h-8 text-primary-container group-hover:rotate-12 transition-transform duration-300" />
          <span className="font-display-xl text-2xl font-black text-on-surface tracking-tighter uppercase">
            Urban Rebel
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className="font-body-md text-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors font-medium relative py-1 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary-container transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex gap-4 items-center">
          <button
            onClick={(e) => handleNavClick(e, 'colors')}
            className="font-label-caps text-xs uppercase text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
          >
            Configure
          </button>
          <button
            onClick={(e) => handleNavClick(e, 'cta')}
            className="bg-primary-container text-on-primary-container px-6 py-2.5 rounded-sm font-label-caps text-xs uppercase hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-primary-container/20 cursor-pointer"
          >
            Book Test Ride
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={(e) => handleNavClick(e, 'cta')}
            className="bg-primary-container text-on-primary-container px-4 py-2 rounded-sm font-label-caps text-xs uppercase hover:brightness-110 transition-all shadow-lg shadow-primary-container/20 cursor-pointer"
          >
            Book
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-on-surface p-1 hover:text-primary transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-surface-container border-b border-outline-variant/30 px-6 py-6 space-y-4 shadow-2xl flex flex-col items-center">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className="w-full text-center py-2 font-body-md text-base uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={(e) => handleNavClick(e, 'colors')}
            className="w-full text-center py-2 font-label-caps text-sm uppercase text-on-surface-variant hover:text-on-surface"
          >
            Configure
          </button>
        </div>
      )}
    </nav>
  );
}
