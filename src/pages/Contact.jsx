import React from 'react';
import { ArrowRight, MapPin, Mail, Phone, Globe, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Contact = () => {
  const fadeInUp = {
    hidden:  { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
  };
  const staggerContainer = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.14 } },
  };

  const offices = [
    { city: 'New York',   address: '1 World Trade Center, Suite 8500, NY 10007',              phone: '+1 (212) 555-0198' },
    { city: 'London',    address: '1 Canada Square, Canary Wharf, London E14 5AB',           phone: '+44 20 7946 0958' },
    { city: 'Singapore', address: '8 Marina View, Asia Square Tower 1, 018960',              phone: '+65 6789 0123'    },
    { city: 'Dubai',     address: 'Dubai International Financial Centre, Gate Village 5',    phone: '+971 4 555 0192'  },
  ];

  return (
    <div className="w-full flex flex-col bg-brand-cream text-brand-espresso">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="page-hero bg-brand-cream-alt border-b border-brand-sand relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 invert" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-accent/6 rounded-full blur-[140px]" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl">
            <motion.span variants={fadeInUp} className="label-tag mb-6 inline-block">Connect With Us</motion.span>
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tighter text-brand-espresso leading-[1.05]">
              Initiate a <br />
              <span className="font-light italic text-brand-mocha" style={{ fontFamily: "'Playfair Display', serif" }}>
                conversation.
              </span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-brand-mocha font-light leading-relaxed max-w-3xl">
              Whether you are facing unprecedented disruption or seeking to capitalize on a massive growth opportunity, our global experts are ready to partner with you.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Main Contact ──────────────────────────────────── */}
      <section className="section-padding bg-brand-cream">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

            {/* ── Contact Form ── */}
            <motion.div
              initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="bg-brand-linen p-8 md:p-12 border border-brand-sand shadow-sm rounded-sm relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-accent/5 rounded-full blur-[80px] pointer-events-none" />
              <h3 className="text-2xl md:text-3xl font-bold text-brand-espresso mb-8 tracking-tight">Send us a message</h3>

              <form className="space-y-5 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-brand-mocha font-bold mb-2">First Name</label>
                    <input
                      type="text"
                      placeholder="Jane"
                      className="w-full bg-brand-cream border border-brand-sand px-4 py-3 text-brand-espresso focus:outline-none focus:border-brand-accent transition-colors placeholder:text-brand-ash rounded-sm text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-brand-mocha font-bold mb-2">Last Name</label>
                    <input
                      type="text"
                      placeholder="Doe"
                      className="w-full bg-brand-cream border border-brand-sand px-4 py-3 text-brand-espresso focus:outline-none focus:border-brand-accent transition-colors placeholder:text-brand-ash rounded-sm text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-brand-mocha font-bold mb-2">Corporate Email</label>
                  <input
                    type="email"
                    placeholder="jane.doe@company.com"
                    className="w-full bg-brand-cream border border-brand-sand px-4 py-3 text-brand-espresso focus:outline-none focus:border-brand-accent transition-colors placeholder:text-brand-ash rounded-sm text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-brand-mocha font-bold mb-2">Inquiry Type</label>
                  <select className="w-full bg-brand-cream border border-brand-sand px-4 py-3 text-brand-espresso focus:outline-none focus:border-brand-accent transition-colors appearance-none rounded-sm text-sm">
                    <option>Strategic Consulting</option>
                    <option>Digital Transformation</option>
                    <option>M&A Advisory</option>
                    <option>Media Inquiry</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-brand-mocha font-bold mb-2">Message</label>
                  <textarea
                    rows={5}
                    placeholder="How can we help you transform?"
                    className="w-full bg-brand-cream border border-brand-sand px-4 py-3 text-brand-espresso focus:outline-none focus:border-brand-accent transition-colors resize-none placeholder:text-brand-ash rounded-sm text-sm"
                  />
                </div>

                <button type="button" className="btn-primary w-full justify-center mt-2">
                  Submit Inquiry <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </motion.div>

            {/* ── Direct Contact + Hubs ── */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
              className="flex flex-col justify-between gap-10"
            >
              {/* Direct lines */}
              <div>
                <motion.h4 variants={fadeInUp} className="text-xl font-bold text-brand-espresso mb-6 border-b border-brand-sand pb-4">Direct Inquiries</motion.h4>
                <div className="space-y-6">
                  {[
                    { icon: MessageSquare, label: 'New Business',       value: 'collaborate@myconsulting.com' },
                    { icon: Mail,          label: 'Media & Press',       value: 'press@myconsulting.com'       },
                    { icon: Phone,         label: 'Global HQ (New York)',value: '+1 (212) 555-0000'            },
                  ].map(({ icon: Icon, label, value }, i) => (
                    <motion.div variants={fadeInUp} key={i} className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-sm bg-brand-linen border border-brand-sand flex items-center justify-center flex-shrink-0 group-hover:bg-brand-accent group-hover:border-brand-accent transition-all duration-300">
                        <Icon className="w-4 h-4 text-brand-accent group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-brand-espresso font-bold text-sm mb-0.5">{label}</p>
                        <p className="text-brand-mocha font-light text-sm group-hover:text-brand-accent transition-colors">{value}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Office hubs */}
              <div>
                <motion.h4 variants={fadeInUp} className="text-xl font-bold text-brand-espresso mb-6 border-b border-brand-sand pb-4">Key Global Hubs</motion.h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {offices.map((office, idx) => (
                    <motion.div variants={fadeInUp} key={idx} className="group">
                      <div className="flex items-center gap-2 mb-1.5">
                        <Globe className="w-3.5 h-3.5 text-brand-accent flex-shrink-0" />
                        <h5 className="text-brand-espresso font-bold text-sm">{office.city}</h5>
                      </div>
                      <p className="text-brand-mocha text-xs font-light leading-relaxed mb-1 pl-5">{office.address}</p>
                      <p className="text-brand-walnut text-xs font-medium pl-5">{office.phone}</p>
                    </motion.div>
                  ))}
                </div>
                <motion.div variants={fadeInUp} className="mt-7">
                  <button className="text-xs font-bold uppercase tracking-widest text-brand-espresso border-b border-brand-espresso/30 pb-1 hover:text-brand-accent hover:border-brand-accent transition-colors">
                    View all 50+ locations →
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Map Banner ─────────────────────────────────────── */}
      <section className="h-56 md:h-72 w-full bg-brand-cream-alt relative border-t border-brand-sand overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
          alt="World map"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-cream-alt/80 via-brand-cream-alt/40 to-brand-cream-alt/20" />
        <div className="absolute inset-0 flex items-center justify-center flex-col text-center z-10">
          <MapPin className="w-10 h-10 text-brand-accent mb-3 animate-bounce drop-shadow-md" />
          <h3 className="text-2xl font-bold text-brand-espresso tracking-tight">Global Impact.</h3>
          <p className="text-brand-mocha font-light text-sm mt-1">Navigating complexity across every major market.</p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
