import React from 'react';
import { ArrowRight, Globe2, BookOpen, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Careers = () => {
  const fadeInUp = {
    hidden:  { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
  };
  const staggerContainer = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.14 } },
  };

  return (
    <div className="w-full flex flex-col bg-brand-cream text-brand-espresso">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="page-hero bg-brand-cream-alt border-b border-brand-sand relative">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover opacity-15"
            alt="Team collaborating"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-cream-alt/95 via-brand-cream-alt/80 to-brand-cream-alt/60" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl">
            <motion.span variants={fadeInUp} className="label-tag mb-6 inline-block">Careers at My Consulting Limited</motion.span>
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tighter text-brand-espresso leading-[1.05]">
              Do work that <br />
              <span className="font-light italic text-brand-mocha" style={{ fontFamily: "'Playfair Display', serif" }}>
                changes the world.
              </span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-brand-mocha font-light leading-relaxed max-w-3xl mb-10">
              We are assembling a global coalition of the brightest minds, the boldest innovators, and the most relentless problem solvers.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link to="#open-roles" className="btn-primary">View Open Roles <ArrowRight className="w-4 h-4" /></Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Life at the Firm ──────────────────────────────── */}
      <section className="section-padding bg-brand-cream">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left — content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}
            >
              <p className="section-label">Life at the Firm</p>
              <h2 className="text-4xl md:text-5xl font-bold text-brand-espresso mb-8 tracking-tight leading-tight">
                An environment engineered for{' '}
                <span className="font-light italic text-brand-mocha" style={{ fontFamily: "'Playfair Display', serif" }}>
                  extreme growth.
                </span>
              </h2>
              <p className="text-lg text-brand-mocha font-light leading-relaxed mb-6">
                Forget rigid hierarchies and arbitrary tenure requirements. At My Consulting Limited, advancement is driven entirely by merit, impact, and intellectual horsepower.
              </p>
              <p className="text-lg text-brand-mocha font-light leading-relaxed mb-10">
                You will be immediately immersed in high-stakes environments, working alongside seasoned partners and C-suite executives on day one. We provide the platform; you provide the brilliance.
              </p>
              <div className="space-y-6">
                {[
                  { icon: BookOpen, title: 'Unrivaled Learning',  desc: 'Access to proprietary knowledge bases and continuous executive coaching.' },
                  { icon: Globe2,   title: 'Global Mobility',     desc: 'Seamlessly transition between our 50+ offices worldwide.' },
                  { icon: Heart,    title: 'Radical Flexibility', desc: 'Results matter more than facetime. We trust our people to manage their energy.' },
                ].map(({ icon: Icon, title, desc }, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-11 h-11 rounded-sm bg-brand-linen border border-brand-sand flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-brand-accent" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-brand-espresso mb-1">{title}</h4>
                      <p className="text-sm text-brand-mocha font-light">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — photo collage (full color) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-3 relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=85&w=600"
                  className="rounded-sm w-full aspect-square object-cover shadow-md hover:shadow-lg transition-shadow"
                  alt="Consulting team at work"
                />
                <img
                  src="https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&q=85&w=600"
                  className="rounded-sm w-full aspect-square object-cover mt-6 shadow-md hover:shadow-lg transition-shadow"
                  alt="Team brainstorming"
                />
                <img
                  src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=85&w=600"
                  className="rounded-sm w-full aspect-video object-cover col-span-2 shadow-md hover:shadow-lg transition-shadow"
                  alt="Modern office space"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Diversity & Inclusion ─────────────────────────── */}
      <section className="section-padding bg-brand-cream-alt border-y border-brand-sand">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <p className="section-label">Diversity, Equity & Inclusion</p>
            <h2 className="text-4xl md:text-5xl font-bold text-brand-espresso tracking-tight mb-8">Diverse minds solve complex problems.</h2>
            <p className="text-xl text-brand-mocha font-light leading-relaxed mb-14">
              Monocultures fail. To solve the world's most multidimensional problems, we require multidimensional teams. We are fundamentally committed to building an environment where radical diversity of thought, background, and identity is aggressively sought and fiercely protected.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
            {[
              { stat: '50%',  label: 'Women in Leadership by 2028' },
              { stat: '100%', label: 'Pay Equity Globally' },
              { stat: '$1B',  label: 'Supplier Diversity Commitment' },
            ].map(({ stat, label }, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: idx * 0.15 }}
                className="cream-card p-9"
              >
                <div className="text-5xl font-light text-brand-espresso mb-4">{stat}</div>
                <div className="text-sm uppercase tracking-widest font-bold text-brand-accent">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Career Path + Application ─────────────────────── */}
      <section className="section-padding bg-brand-cream">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <p className="section-label">The Journey</p>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-espresso tracking-tight">Your trajectory at My Consulting.</h2>
          </div>

          {/* Path steps */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 relative">
            <div className="hidden md:block absolute top-6 left-16 right-16 h-0.5 bg-brand-sand z-0" />
            {[
              { role: 'Business Analyst',    desc: 'For recent graduates. Heavy quantitative analysis, modeling, and primary research.' },
              { role: 'Associate',           desc: 'For MBA grads or experienced professionals. Lead workstreams and structure problems.' },
              { role: 'Engagement Manager',  desc: 'Lead entire project teams and manage day-to-day client executive relationships.' },
              { role: 'Partner',             desc: 'Drive firm strategy, own major client portfolios, and shape intellectual capital.' },
            ].map((path, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: idx * 0.12 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-full bg-brand-cream border-4 border-brand-accent/50 shadow-md flex items-center justify-center mb-4">
                  <div className="w-2.5 h-2.5 bg-brand-accent rounded-full" />
                </div>
                <h4 className="text-sm md:text-base font-bold text-brand-espresso mb-2">{path.role}</h4>
                <p className="text-xs md:text-sm text-brand-mocha font-light hidden md:block leading-relaxed">{path.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Application process */}
          <div className="bg-brand-linen border border-brand-sand p-8 md:p-12 lg:p-16 rounded-sm">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div>
                <p className="section-label">How to Apply</p>
                <h3 className="text-3xl md:text-4xl font-bold text-brand-espresso tracking-tight mb-6">The assessment process.</h3>
                <p className="text-brand-mocha font-light leading-relaxed mb-8">
                  Our selection process is notoriously rigorous, designed to test not just what you know, but how you think under pressure. We look for intellectual curiosity, analytical horsepower, and an undeniable bias for action.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand-accent border-b border-brand-accent/40 pb-1.5 hover:text-brand-accentHover transition-colors group"
                >
                  Contact Recruiting <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>

              <div className="space-y-6">
                {[
                  { step: '01', title: 'Resume & Credentials Review', desc: 'Submit your academic records, professional history, and standardized test scores.' },
                  { step: '02', title: 'Digital Assessment',          desc: 'A gamified, AI-driven evaluation of cognitive agility and problem-solving velocity.' },
                  { step: '03', title: 'Case Interviews',             desc: 'Multiple rounds of intense, real-world business cases with current Partners.' },
                  { step: '04', title: 'Final Fit Interview',         desc: 'A deep dive into your values, resilience, and leadership potential.' },
                ].map(({ step, title, desc }, idx) => (
                  <div key={idx} className="flex gap-5">
                    <div className="text-xl font-light text-brand-accent flex-shrink-0 w-8">{step}</div>
                    <div>
                      <h4 className="text-base font-bold text-brand-espresso mb-1">{title}</h4>
                      <p className="text-sm text-brand-mocha font-light">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section id="open-roles" className="section-padding bg-brand-cream-alt text-brand-espresso text-center px-4 relative overflow-hidden border-t border-brand-sand">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-full bg-brand-accent/5 blur-[100px] pointer-events-none" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight max-w-4xl mx-auto leading-tight">
              Ready to take the <br />
              <span className="font-light italic text-brand-accent" style={{ fontFamily: "'Playfair Display', serif" }}>first step?</span>
            </h2>
            <p className="text-lg md:text-xl mb-12 text-brand-mocha max-w-2xl mx-auto font-light">
              Explore our current openings across all global offices and practices.
            </p>
            <Link to="/contact" className="btn-primary">
              View Openings <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
