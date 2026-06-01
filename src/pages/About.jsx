import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const About = () => {
  const fadeInUp = {
    hidden:  { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
  };
  const staggerContainer = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.14 } },
  };

  const leadership = [
    { name: 'Eleanor Sterling', role: 'Global Chief Executive Officer',          img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=85&w=800' },
    { name: 'James Alcott',     role: 'Chief Strategy Officer',                  img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=85&w=800' },
    { name: 'Dr. Sarah Chen',   role: 'Global Head of Digital Integration',      img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=85&w=800' },
    { name: 'Marcus Thorne',    role: 'Chief Operations & Supply Chain Officer', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=85&w=800' },
  ];

  const milestones = [
    { year: '1985', title: 'Firm Foundation',     desc: 'Founded in New York with a revolutionary approach to corporate restructuring and turnaround strategy.' },
    { year: '1998', title: 'Global Expansion',    desc: 'Opened 12 new offices across Europe and Asia, establishing a truly global operational footprint.' },
    { year: '2010', title: 'Digital Integration', desc: 'Launched our dedicated Digital Transformation practice ahead of the market curve, advising Fortune 500 leaders.' },
    { year: '2026', title: 'AI-First Era',        desc: 'Pioneering the integration of autonomous systems and Generative AI into enterprise strategy and execution.' },
  ];

  return (
    <div className="w-full flex flex-col bg-brand-cream text-brand-espresso">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="page-hero bg-brand-cream-alt border-b border-brand-sand relative">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover opacity-15"
            alt="Office interior"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-cream-alt/95 via-brand-cream-alt/80 to-brand-cream-alt/60" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl">
            <motion.span variants={fadeInUp} className="label-tag mb-6 inline-block">Our Firm</motion.span>
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tighter text-brand-espresso leading-[1.05]">
              Defining the future <br />
              <span className="font-light italic text-brand-mocha" style={{ fontFamily: "'Playfair Display', serif" }}>
                of global business.
              </span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-brand-mocha font-light leading-relaxed max-w-3xl">
              For over four decades, My Consulting Limited has been the trusted advisor to the world's most influential organizations, governments, and institutions.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Legacy + Timeline ─────────────────────────────── */}
      <section className="section-padding bg-brand-cream">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

            {/* Left — narrative */}
            <motion.div
              initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}
            >
              <p className="section-label">Our Legacy</p>
              <h2 className="text-4xl md:text-5xl font-bold text-brand-espresso mb-8 tracking-tight leading-tight">
                Built on intellectual rigor and{' '}
                <span className="font-light italic text-brand-mocha" style={{ fontFamily: "'Playfair Display', serif" }}>
                  uncompromising integrity.
                </span>
              </h2>
              <p className="text-lg text-brand-mocha font-light leading-relaxed mb-6">
                What began as a boutique advisory firm has grown into a global powerhouse. We have consistently anticipated major market shifts, from the dawn of globalization to the current AI revolution, helping our clients not just survive, but lead their respective industries.
              </p>
              <p className="text-lg text-brand-mocha font-light leading-relaxed mb-12">
                Our culture is rooted in a fundamental belief: complex problems require multidimensional thinking. We assemble bespoke teams of strategists, data scientists, and industry veterans to deliver profound, measurable impact.
              </p>
              <div className="grid grid-cols-2 gap-8 border-t border-brand-sand pt-10">
                <div>
                  <div className="text-5xl font-light text-brand-espresso mb-2">40+</div>
                  <div className="text-xs uppercase tracking-widest text-brand-accent font-bold">Years of Excellence</div>
                </div>
                <div>
                  <div className="text-5xl font-light text-brand-espresso mb-2">95%</div>
                  <div className="text-xs uppercase tracking-widest text-brand-accent font-bold">Client Retention</div>
                </div>
              </div>
            </motion.div>

            {/* Right — timeline */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
              className="relative border-l-2 border-brand-sand pl-10 ml-4 md:ml-0"
            >
              {milestones.map((milestone, idx) => (
                <motion.div variants={fadeInUp} key={idx} className="mb-12 relative">
                  <div className="absolute w-4 h-4 bg-brand-accent rounded-full -left-[calc(2.5rem+0.5rem)] top-1.5 border-4 border-brand-cream" />
                  <h4 className="text-2xl font-bold text-brand-espresso mb-1">{milestone.year}</h4>
                  <h5 className="text-base font-semibold text-brand-walnut mb-2">{milestone.title}</h5>
                  <p className="text-brand-mocha font-light leading-relaxed text-sm">{milestone.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Global Footprint ──────────────────────────────── */}
      <section className="section-padding bg-brand-cream-alt border-y border-brand-sand relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=20&w=2000')] opacity-5 bg-cover bg-center mix-blend-multiply" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16"
          >
            <p className="section-label">Global Reach</p>
            <h2 className="text-4xl md:text-5xl font-bold text-brand-espresso tracking-tight">Worldwide presence. Local expertise.</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {['North America', 'Europe', 'Asia Pacific', 'Middle East & Africa'].map((region, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                className="cream-card p-7 hover:shadow-md"
              >
                <MapPin className="w-7 h-7 text-brand-accent mb-5" />
                <h4 className="text-lg font-bold text-brand-espresso mb-3">{region}</h4>
                <p className="text-brand-mocha text-sm font-light leading-relaxed mb-5">
                  Fully integrated offices delivering seamless execution across borders and regulatory environments.
                </p>
                <Link to="/contact" className="text-xs font-bold uppercase tracking-widest text-brand-accent hover:text-brand-accentHover transition-colors">
                  View Offices →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Leadership ────────────────────────────────────── */}
      <section className="section-padding bg-brand-cream">
        <div className="container-custom">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          >
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="max-w-2xl">
                <motion.p variants={fadeInUp} className="section-label">Leadership</motion.p>
                <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold text-brand-espresso tracking-tight">
                  Guided by{' '}
                  <span className="font-light italic text-brand-mocha" style={{ fontFamily: "'Playfair Display', serif" }}>
                    visionary minds.
                  </span>
                </motion.h2>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7">
              {leadership.map((leader, idx) => (
                <motion.div variants={fadeInUp} key={idx} className="group">
                  {/* Portrait — full opacity, natural colors */}
                  <div className="relative overflow-hidden mb-4 rounded-sm aspect-[3/4] shadow-md">
                    <img
                      src={leader.img} alt={leader.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Very subtle bottom vignette only */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                  </div>
                  <h4 className="text-base md:text-lg font-bold text-brand-espresso mb-1">{leader.name}</h4>
                  <p className="text-xs uppercase tracking-widest text-brand-mocha font-semibold leading-relaxed">{leader.role}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="section-padding bg-brand-cream-alt text-brand-espresso text-center px-4 relative overflow-hidden border-t border-brand-sand">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-full bg-brand-accent/5 blur-[100px] pointer-events-none" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight max-w-4xl mx-auto leading-tight">
              Join the minds shaping <br />
              <span className="font-light italic text-brand-accent" style={{ fontFamily: "'Playfair Display', serif" }}>
                the future.
              </span>
            </h2>
            <p className="text-lg md:text-xl mb-12 text-brand-mocha max-w-2xl mx-auto font-light">
              We are constantly seeking brilliant, unconventional thinkers to join our global ranks.
            </p>
            <Link to="/careers" className="btn-primary">
              Explore Careers <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
