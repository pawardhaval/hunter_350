import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarCheck, ShieldCheck, MapPin, Send } from 'lucide-react';
import dapperGrey from '../assets/dapper-grey.png';

export default function CTA() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Enter a valid email address';
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[-+() ]/g, ''))) {
      tempErrors.phone = 'Enter a valid 10-digit phone number';
    }
    if (!formData.city.trim()) tempErrors.city = 'City name is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulate API submit
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setShowForm(false);
        setFormData({ name: '', email: '', phone: '', city: '' });
      }, 3000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="cta" className="relative py-32 md:py-40 bg-surface-container-lowest overflow-hidden text-on-surface">
      {/* Background with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={dapperGrey}
          alt="Call to Action Background"
          className="w-full h-full object-cover opacity-20 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Pitch Headline (Left side) */}
        <div className="lg:col-span-7 space-y-6">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-label-caps text-xs text-primary uppercase tracking-[0.2em] block"
          >
            Take The Leap
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display-xl text-4xl md:text-6xl font-black uppercase tracking-tight text-on-surface"
          >
            Ready to Ride?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-body-lg text-lg text-on-surface-variant max-w-xl leading-relaxed"
          >
            Do not just take our word for it. Experience the agility, throttle response, and classic thumping exhaust of the Royal Enfield Hunter 350 firsthand on the streets near you.
          </motion.p>

          {!showForm && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={() => setShowForm(true)}
                className="bg-primary-container hover:brightness-110 text-on-primary-container px-10 py-5 rounded-sm font-label-caps text-sm uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-primary-container/25 active:scale-95"
              >
                Book a Test Ride
                <CalendarCheck className="w-4 h-4" />
              </button>
              <button
                onClick={() => alert('Redirecting you to the closest dealership map...')}
                className="border border-outline hover:bg-on-surface/5 text-on-surface px-10 py-5 rounded-sm font-label-caps text-sm uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Find a Dealer
                <MapPin className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </div>

        {/* Dynamic Booking Form Panel (Right side) */}
        <div className="lg:col-span-5 w-full">
          <AnimatePresence mode="wait">
            {showForm && (
              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 40, scale: 0.95 }}
                transition={{ type: 'spring', damping: 20 }}
                className="glass-card p-8 rounded-sm border border-outline-variant/30 shadow-2xl relative"
              >
                {/* Close Form X */}
                <button
                  onClick={() => setShowForm(false)}
                  className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface text-sm cursor-pointer"
                >
                  Cancel
                </button>

                {submitted ? (
                  // Success Message
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                      <ShieldCheck className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h3 className="font-display-xl text-xl font-black uppercase text-on-surface">
                      Booking Received!
                    </h3>
                    <p className="font-body-md text-sm text-on-surface-variant max-w-xs">
                      Your request has been logged. An official Royal Enfield rep will contact you shortly to lock down your test ride schedule.
                    </p>
                  </motion.div>
                ) : (
                  // Test Ride Form
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="text-left border-b border-outline-variant/20 pb-3">
                      <h3 className="font-display-xl text-lg font-black uppercase text-on-surface">
                        Enter Rider Details
                      </h3>
                      <p className="font-body-md text-xs text-on-surface-variant">
                        Fill out the information below to claim your slot.
                      </p>
                    </div>

                    {/* Full Name */}
                    <div className="space-y-1">
                      <label className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider block">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-surface-container/50 border border-outline-variant/30 focus:border-primary px-4 py-2.5 rounded-sm font-body-md text-sm text-on-surface outline-none transition-colors"
                        placeholder="John Doe"
                      />
                      {errors.name && (
                        <p className="text-primary text-[11px] font-body-md mt-0.5">{errors.name}</p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div className="space-y-1">
                      <label className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider block">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-surface-container/50 border border-outline-variant/30 focus:border-primary px-4 py-2.5 rounded-sm font-body-md text-sm text-on-surface outline-none transition-colors"
                        placeholder="johndoe@example.com"
                      />
                      {errors.email && (
                        <p className="text-primary text-[11px] font-body-md mt-0.5">{errors.email}</p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-1">
                      <label className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider block">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-surface-container/50 border border-outline-variant/30 focus:border-primary px-4 py-2.5 rounded-sm font-body-md text-sm text-on-surface outline-none transition-colors"
                        placeholder="9876543210"
                      />
                      {errors.phone && (
                        <p className="text-primary text-[11px] font-body-md mt-0.5">{errors.phone}</p>
                      )}
                    </div>

                    {/* Selected City */}
                    <div className="space-y-1">
                      <label className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider block">
                        City / Region
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full bg-surface-container/50 border border-outline-variant/30 focus:border-primary px-4 py-2.5 rounded-sm font-body-md text-sm text-on-surface outline-none transition-colors"
                        placeholder="London / NYC / Madrid"
                      />
                      {errors.city && (
                        <p className="text-primary text-[11px] font-body-md mt-0.5">{errors.city}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-primary-container hover:brightness-110 text-on-primary-container py-3 rounded-sm font-label-caps text-xs uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-primary-container/20 mt-2"
                    >
                      Submit Request
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
