import React from 'react';
import { ArrowRight, HeartPulse, Landmark, Zap, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Industries = () => {
  const fadeInUp = {
    hidden:  { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
  };
  const staggerContainer = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.14 } },
  };

  const industries = [
    {
      id: 'financial',
      title: 'Financial Services',
      icon: Landmark,
      desc: 'Navigate crippling regulatory complexity, unprecedented digital disruption, and radically shifting consumer expectations. We help leading financial institutions build highly resilient, agile operating models that drive sustainable, long-term growth in a volatile macroeconomic environment.',
      challenges:  ['Decentralized Finance (DeFi) disruption', 'Stringent global regulatory compliance', 'Legacy system modernization'],
      strategies:  ['Open Banking architectures', 'AI-driven risk models', 'Hyper-personalized wealth management'],
      img: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&q=85&w=1200',
    },
    {
      id: 'healthcare',
      title: 'Healthcare & Life Sciences',
      icon: HeartPulse,
      desc: 'Transform patient care pathways and accelerate medical innovation. Our experts guide top-tier healthcare organizations through digital health adoption, radical operational efficiency, and navigating the incredibly complex dynamics of global payer-provider markets.',
      challenges:  ['Exploding R&D costs', 'Value-based care transitions', 'Supply chain vulnerabilities in pharma'],
      strategies:  ['Generative AI in drug discovery', 'Digital therapeutics integration', 'Predictive population health analytics'],
      img: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=85&w=1200',
    },
    {
      id: 'technology',
      title: 'Technology, Media & Telecommunications',
      icon: Code2,
      desc: 'Stay ahead of exponential technological change. We deeply partner with tech giants and disruptive challengers to reinvent their core product offerings, profitably enter new geographic markets, and aggressively optimize their global go-to-market strategies.',
      challenges:  ['Erosion of traditional revenue streams', 'Fierce global talent wars', 'Rapid technology obsolescence'],
      strategies:  ['As-a-Service model transitions', 'Ecosystem and platform plays', 'Aggressive programmatic M&A'],
      img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=85&w=1200',
    },
    {
      id: 'energy',
      title: 'Energy & Transition',
      icon: Zap,
      desc: 'Lead the critical global transition to a sustainable energy future. We aggressively help energy companies relentlessly optimize their current asset portfolios while investing strategically in renewables, hydrogen, and next-generation storage technologies.',
      challenges:  ['Geopolitical supply shocks', 'Intense ESG pressure from capital markets', 'Intermittency of renewable sources'],
      strategies:  ['Grid modernization & smart infrastructure', 'Carbon capture utilization', 'Decentralized energy ecosystems'],
      img: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=85&w=1200',
    },
  ];

  return (
    <div className="w-full flex flex-col bg-brand-cream text-brand-espresso">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="page-hero bg-brand-cream-alt text-brand-espresso border-b border-brand-sand relative">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover opacity-12"
            alt="City skyline"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-cream-alt/95 via-brand-cream-alt/80 to-brand-cream-alt/60" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl">
            <motion.span variants={fadeInUp} className="label-tag mb-6 inline-block">Global Industries</motion.span>
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tighter leading-[1.05] text-brand-espresso">
              Deep expertise <br />
              <span className="font-light italic text-brand-mocha" style={{ fontFamily: "'Playfair Display', serif" }}>
                across every sector.
              </span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-brand-mocha font-light leading-relaxed max-w-3xl">
              We bring hyper-specialized knowledge and a vast global perspective to solve the unique challenges facing your industry today and tomorrow.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Industries Detail ─────────────────────────────── */}
      <section className="section-padding bg-brand-cream">
        <div className="container-custom">
          <div className="flex flex-col space-y-20 md:space-y-28">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.id}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer}
                className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-start lg:items-center gap-10 lg:gap-16`}
              >
                {/* Image */}
                <motion.div variants={fadeInUp} className="w-full lg:w-5/12 group relative pb-10 md:pb-0">
                  {/* Offset shadow block */}
                  <div className="absolute inset-0 bg-brand-sand/60 transform translate-x-3 translate-y-3 rounded-sm" />
                  <div className="relative w-full overflow-hidden rounded-sm shadow-lg">
                    <img
                      src={industry.img} alt={industry.title}
                      className="w-full aspect-[4/3] lg:h-[430px] lg:aspect-auto object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Very subtle warm gradient — not obscuring image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  </div>
                  {/* Icon badge */}
                  <div className="absolute bottom-0 left-4 z-20 bg-brand-cream p-5 border border-brand-sand shadow-xl rounded-sm hidden md:flex items-center justify-center">
                    <industry.icon className="w-8 h-8 text-brand-accent" />
                  </div>
                </motion.div>

                {/* Content */}
                <motion.div variants={fadeInUp} className="w-full lg:w-7/12 lg:px-4">
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-espresso mb-6 tracking-tight">{industry.title}</h2>
                  <p className="text-lg text-brand-mocha leading-relaxed mb-8 font-light">{industry.desc}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                    <div>
                      <h4 className="text-xs uppercase tracking-widest text-brand-accent font-bold mb-4 border-b border-brand-sand pb-2">Key Challenges</h4>
                      <ul className="space-y-3">
                        {industry.challenges.map((c, i) => (
                          <li key={i} className="text-sm text-brand-walnut font-medium flex items-start gap-2">
                            <span className="text-brand-accent/80 mt-0.5 font-bold">—</span> {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-widest text-brand-accent font-bold mb-4 border-b border-brand-sand pb-2">Strategic Imperatives</h4>
                      <ul className="space-y-3">
                        {industry.strategies.map((s, i) => (
                          <li key={i} className="text-sm text-brand-walnut font-medium flex items-start gap-2">
                            <span className="text-brand-accent font-bold mt-0.5">+</span> {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand-accent border-b border-brand-accent/40 pb-1.5 hover:text-brand-accentHover hover:border-brand-accentHover transition-colors group"
                  >
                    Explore this sector <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="section-padding bg-brand-cream-alt text-brand-espresso text-center relative overflow-hidden border-t border-brand-sand">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-full bg-brand-accent/5 blur-[100px] pointer-events-none" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight max-w-4xl mx-auto leading-tight">
              Don't see your <br />
              <span className="font-light italic text-brand-accent" style={{ fontFamily: "'Playfair Display', serif" }}>industry?</span>
            </h2>
            <p className="text-xl mb-14 text-brand-mocha max-w-2xl mx-auto font-light">
              Our deeply analytical strategic frameworks are universally applicable. Connect with us to see how we can bring our unrivaled expertise to your specific domain.
            </p>
            <Link to="/contact" className="btn-primary">
              Speak with an Expert <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Industries;
