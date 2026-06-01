import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const RootLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navigation = [
    { name: 'Services',   href: '/services'   },
    { name: 'Industries', href: '/industries' },
    { name: 'Insights',   href: '/insights'   },
    { name: 'About Us',   href: '/about'      },
    { name: 'Careers',    href: '/careers'    },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-brand-cream text-brand-espresso">

      {/* ── Navbar ───────────────────────────────────────── */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-brand-cream/95 backdrop-blur-xl border-b border-brand-sand shadow-sm py-0'
            : 'bg-transparent border-b border-transparent py-0'
        }`}
      >
        <div className="container-custom">
          <div className="flex justify-between items-center h-20">

            {/* Logo */}
            <Link
              to="/"
              className="flex items-baseline gap-1 group"
            >
              <span className="text-xl font-bold tracking-tight text-brand-espresso group-hover:text-brand-accent transition-colors">
                My Consulting
              </span>
              <span className="text-xl font-light tracking-tight text-brand-accent">
                Limited
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-9">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`relative text-sm font-medium uppercase tracking-widest transition-colors duration-300 group
                    ${location.pathname === item.href
                      ? 'text-brand-accent'
                      : 'text-brand-walnut hover:text-brand-accent'
                    }`}
                >
                  {item.name}
                  <span className="absolute -bottom-1.5 left-0 h-0.5 bg-brand-accent transition-all duration-300 w-0 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-6">
              <button className="flex items-center gap-1.5 text-brand-mocha hover:text-brand-accent transition-colors text-sm">
                <Globe className="h-4 w-4" />
                <span className="font-semibold tracking-wider uppercase text-xs">EN</span>
              </button>
              <Link
                to="/contact"
                className="btn-primary text-xs px-6 py-2.5"
              >
                Contact Us
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-brand-espresso hover:text-brand-accent transition-colors p-2"
            >
              {isMobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.22 }}
              className="md:hidden absolute w-full border-t border-brand-sand bg-brand-cream/98 backdrop-blur-2xl shadow-xl overflow-y-auto max-h-[90vh]"
            >
              <div className="container-custom py-8 space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="flex items-center justify-between py-4 border-b border-brand-sand text-lg font-medium text-brand-espresso hover:text-brand-accent transition-colors"
                  >
                    {item.name}
                    <ArrowRight className="w-4 h-4 opacity-40" />
                  </Link>
                ))}
                <div className="pt-6">
                  <Link to="/contact" className="btn-primary w-full text-center">
                    Contact Us
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Page Content ─────────────────────────────────── */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="bg-brand-dark text-white pt-20 pb-10 border-t border-brand-darker">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 mb-14">

            {/* Brand column */}
            <div className="md:col-span-4">
              <div className="mb-6">
                <span className="text-2xl font-bold text-white">My Consulting</span>
                <span className="text-2xl font-light text-brand-accentGlow">Limited</span>
              </div>
              <p className="text-sm text-white/50 leading-relaxed mb-8 max-w-sm">
                A premier global consulting firm helping visionary leaders shape the future through bold strategy, innovation, and transformative technology.
              </p>
              <div className="flex gap-3">
                {['in', 'tw', 'fb'].map((s) => (
                  <div key={s} className="w-9 h-9 rounded-full bg-white/8 border border-white/15 flex items-center justify-center text-xs font-bold text-white/60 hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-all duration-300 cursor-pointer uppercase">
                    {s}
                  </div>
                ))}
              </div>
            </div>

            {/* Services */}
            <div className="md:col-span-2 md:col-start-6">
              <h3 className="text-xs font-bold mb-6 text-brand-accentGlow uppercase tracking-widest">Services</h3>
              <ul className="space-y-3">
                {['Strategy & Consulting', 'Digital Transformation', 'M&A Advisory', 'Operations'].map((s) => (
                  <li key={s}>
                    <Link to="/services" className="text-white/50 text-sm hover:text-white transition-colors">{s}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries */}
            <div className="md:col-span-2">
              <h3 className="text-xs font-bold mb-6 text-brand-accentGlow uppercase tracking-widest">Industries</h3>
              <ul className="space-y-3">
                {['Financial Services', 'Healthcare', 'Technology', 'Energy'].map((s) => (
                  <li key={s}>
                    <Link to="/industries" className="text-white/50 text-sm hover:text-white transition-colors">{s}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-bold mb-6 text-brand-accentGlow uppercase tracking-widest">Newsletter</h3>
              <p className="text-white/50 text-sm mb-4 leading-relaxed">Get the latest insights delivered to your inbox.</p>
              <form className="flex flex-col gap-3">
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full px-4 py-3 bg-white/6 border border-white/12 focus:outline-none focus:border-brand-accentGlow text-white text-sm placeholder:text-white/30 transition-colors rounded-sm"
                />
                <button type="submit" className="w-full bg-brand-accent text-white px-6 py-3 hover:bg-brand-accentHover transition-colors text-xs font-bold uppercase tracking-widest rounded-sm">
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-wider text-white/35 uppercase">
            <p>© {new Date().getFullYear()} My Consulting Limited. All rights reserved.</p>
            <div className="flex gap-6">
              {['Privacy', 'Terms', 'Cookies'].map((l) => (
                <a key={l} href="#" className="hover:text-white/70 transition-colors">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RootLayout;
