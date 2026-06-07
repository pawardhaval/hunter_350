import React, { useState } from 'react';
import { Send, Bike } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Please provide an email address');
      return;
    }
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setError('Please provide a valid email address');
      return;
    }

    // Success simulation
    setSubscribed(true);
    setError('');
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { label: 'Home', id: 'home' },
    { label: 'Features', id: 'features' },
    { label: 'Colors', id: 'colors' },
    { label: 'Specs', id: 'specs' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Reviews', id: 'reviews' },
  ];

  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/10 text-on-surface py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Bike className="w-8 h-8 text-primary-container" />
            <span className="font-display-xl text-2xl font-black uppercase text-on-surface tracking-tighter">
              Urban Rebel
            </span>
          </div>
          <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
            Defining urban motorcycling for the next generation of rebels. Agile, authentic, and built for the concrete jungle.
          </p>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-6">
          <h4 className="font-label-caps text-xs text-primary uppercase tracking-[0.2em]">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors block"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Column */}
        <div className="space-y-6">
          <h4 className="font-label-caps text-xs text-primary uppercase tracking-[0.2em]">
            Follow the Ride
          </h4>
          <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
            Join the community. Share your setup using the hashtag <span className="text-primary font-bold">#Hunter350</span>.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-outline-variant/20 rounded-sm hover:bg-primary/10 hover:border-primary transition-all duration-300 group"
              aria-label="Facebook"
            >
              <svg className="w-4 h-4 fill-current text-on-surface-variant group-hover:text-on-surface transition-colors" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-outline-variant/20 rounded-sm hover:bg-primary/10 hover:border-primary transition-all duration-300 group"
              aria-label="Instagram"
            >
              <svg className="w-4 h-4 fill-none stroke-current stroke-2 text-on-surface-variant group-hover:text-on-surface transition-colors" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-outline-variant/20 rounded-sm hover:bg-primary/10 hover:border-primary transition-all duration-300 group"
              aria-label="Youtube"
            >
              <svg className="w-4 h-4 fill-current text-on-surface-variant group-hover:text-on-surface transition-colors" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.52 3.5 12 3.5 12 3.5s-7.52 0-9.388.555a3.002 3.002 0 0 0-2.11 2.108C0 8.03 0 12 0 12s0 3.97.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.48 20.5 12 20.5 12 20.5s7.52 0 9.388-.555a3.003 3.003 0 0 0 2.11-2.108C24 15.97 24 12 24 12s0-3.97-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-outline-variant/20 rounded-sm hover:bg-primary/10 hover:border-primary transition-all duration-300 group"
              aria-label="Twitter"
            >
              <svg className="w-4 h-4 fill-current text-on-surface-variant group-hover:text-on-surface transition-colors" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>

        </div>

        {/* Subscribe Column */}
        <div className="space-y-6">
          <h4 className="font-label-caps text-xs text-primary uppercase tracking-[0.2em]">
            Subscribe
          </h4>
          <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
            Stay updated on the latest urban adventures and community gear launches.
          </p>

          {subscribed ? (
            <div className="text-emerald-400 text-xs font-label-caps py-2 bg-emerald-500/10 px-4 border border-emerald-500/20 rounded-sm">
              Thanks for subscribing!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                className="w-full bg-surface-container border-b border-outline-variant/30 text-on-surface p-3 font-body-md text-sm outline-none focus:border-primary transition-colors pr-12"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                aria-label="Submit subscription"
              >
                <Send className="w-4 h-4" />
              </button>
              {error && (
                <p className="text-primary text-[10px] font-body-md mt-1">{error}</p>
              )}
            </form>
          )}
        </div>

      </div>

      {/* Brand copyright notice */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-outline-variant/10 text-center md:text-left flex flex-col md:flex-row justify-between gap-4">
        <p className="font-body-md text-xs text-on-surface-variant">
          © {new Date().getFullYear()} Royal Enfield. Built for the Urban Rebel. All Rights Reserved.
        </p>
        <p> Made with Love by Dhavalsinh Pawar </p>
        <div className="flex justify-center gap-6 font-label-caps text-[10px] text-on-surface-variant">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary transition-colors">Dealer Locator</a>
        </div>
      </div>
    </footer>
  );
}
