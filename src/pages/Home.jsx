import React from 'react';
import { ArrowRight, Star, Lightbulb, Zap, Target, Users, BarChart2, CheckCircle2, Globe, TrendingUp, Shield, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  const fadeInUp = {
    hidden:  { opacity: 0, y: 36 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: 'easeOut' } },
  };
  const staggerContainer = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.18 } },
  };

  return (
    <div className="w-full flex flex-col bg-brand-cream text-brand-espresso">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
        {/* Full-bleed video */}
        <div className="absolute inset-0 w-full h-full">
          <video
            autoPlay loop muted playsInline
            className="absolute top-1/2 left-1/2 w-auto min-w-full min-h-full max-w-none -translate-x-1/2 -translate-y-1/2 object-cover"
          >
            <source src="https://cdn.pixabay.com/video/2020/05/21/40049-424784266_large.mp4" type="video/mp4" />
          </video>
          {/* Warm cream overlay — video fully visible underneath */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-cream/88 via-brand-cream/70 to-brand-cream-alt/85" />
          {/* Subtle amber glow top-left */}
          <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-brand-accent/8 rounded-full blur-[120px]" />
        </div>

        <div className="container-custom relative z-10 text-center md:text-left pt-28 md:pt-0">
          <motion.div
            initial="hidden" animate="visible" variants={staggerContainer}
            className="max-w-4xl mx-auto md:mx-0"
          >
            <motion.span variants={fadeInUp} className="label-tag mb-8 inline-block">
              Leading the Future of Business
            </motion.span>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-brand-espresso mb-8 leading-[1.05]"
            >
              Architecting <br className="hidden md:block" />
              <span className="text-gradient font-light italic" style={{ fontFamily: "'Playfair Display', serif" }}>
                Exponential Growth
              </span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-brand-walnut mb-12 max-w-2xl font-light leading-relaxed">
              We combine visionary strategy with transformative technology to build resilient, future-ready enterprises in an era of unprecedented disruption.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/services" className="btn-primary">
                Discover Our Solutions <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-secondary">
                Book a Consultation
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-brand-ash uppercase tracking-widest">Scroll to explore</span>
          <div className="w-px h-12 bg-brand-sand overflow-hidden relative">
            <motion.div
              animate={{ y: [0, 48, 48] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
              className="w-full h-1/2 bg-brand-accent absolute top-0"
            />
          </div>
        </motion.div>
      </section>

      {/* ── Trusted By ──────────────────────────────────── */}
      <section className="py-14 border-y border-brand-sand bg-brand-linen">
        <div className="container-custom">
          <p className="text-center text-xs font-bold text-brand-ash uppercase tracking-widest mb-10">
            Trusted by global industry leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-50 hover:opacity-100 transition-all duration-700">
            {['Acme Corp', 'GlobalBank', 'TechNova', 'HealthPlus', 'EcoEnergy'].map((logo, i) => (
              <div key={i} className="text-xl font-bold tracking-wider text-brand-walnut">{logo}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Capabilities ────────────────────────────────── */}
      <section className="section-padding bg-brand-cream">
        <div className="container-custom">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer}
            className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8"
          >
            <div className="max-w-2xl">
              <motion.p variants={fadeInUp} className="section-label">Core Capabilities</motion.p>
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold text-brand-espresso tracking-tight leading-tight">
                Transforming complexity into{' '}
                <span className="font-light italic text-brand-mocha" style={{ fontFamily: "'Playfair Display', serif" }}>
                  competitive advantage.
                </span>
              </motion.h2>
            </div>
            <motion.p variants={fadeInUp} className="text-brand-mocha max-w-md text-lg font-light leading-relaxed">
              Our multidisciplinary teams tackle the world's most difficult organizational challenges with rigorous analysis and bold creativity.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {[
              { icon: Lightbulb, title: 'Strategic Vision',       desc: 'Redefining market boundaries and architecting sustainable growth trajectories for global market leaders.' },
              { icon: Zap,       title: 'Digital Innovation',     desc: 'Harnessing AI, cloud computing, and advanced analytics to completely reinvent traditional business models.' },
              { icon: Target,    title: 'Operational Excellence', desc: 'Driving unprecedented efficiency and resilience across your entire global value chain.' },
              { icon: Users,     title: 'Organizational Agility', desc: 'Empowering top-tier talent and activating profound cultural transformation at global scale.' },
            ].map((service, idx) => (
              <motion.div
                variants={fadeInUp} key={idx}
                className="cream-card p-8 hover:bg-brand-cream-alt group cursor-pointer relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/6 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-11 h-11 rounded-full border border-brand-accent/40 flex items-center justify-center mb-7 group-hover:bg-brand-accent group-hover:border-brand-accent transition-all duration-300 text-brand-accent relative z-10">
                  <service.icon className="h-5 w-5 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold mb-3 text-brand-espresso relative z-10">{service.title}</h3>
                <p className="text-brand-mocha text-sm leading-relaxed font-light relative z-10">{service.desc}</p>
                <div className="mt-7 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-accent translate-y-1 group-hover:translate-y-0 transition-transform duration-300 relative z-10">
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Image + Stats ────────────────────────────────── */}
      <section className="section-padding bg-brand-cream-alt border-y border-brand-sand relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-brand-accent/5 rounded-full blur-[140px] -translate-y-1/2 pointer-events-none" />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }} viewport={{ once: true }}
              className="order-2 lg:order-1 relative pb-8 md:pb-6"
            >
              <div className="absolute -inset-2 bg-gradient-to-tr from-brand-accent/15 to-brand-sand/30 rounded-sm" />
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=85&w=1200"
                alt="Expert consulting team at work"
                className="relative w-full aspect-[4/3] lg:h-[480px] lg:aspect-auto object-cover shadow-xl rounded-sm"
              />
              {/* Stat badge */}
              <div className="hidden md:flex absolute -bottom-4 -right-4 bg-brand-cream p-6 border border-brand-sand shadow-xl rounded-sm items-center gap-5 z-10">
                <div className="w-14 h-14 border-2 border-brand-accent flex items-center justify-center text-brand-accent">
                  <TrendingUp className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-4xl font-bold text-brand-espresso tracking-tighter">400<span className="text-brand-accent">%</span></p>
                  <p className="text-xs uppercase tracking-widest font-bold text-brand-mocha mt-1">Average ROI</p>
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
              className="order-1 lg:order-2"
            >
              <motion.p variants={fadeInUp} className="section-label">The My Consulting Difference</motion.p>
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold text-brand-espresso tracking-tight mb-8 leading-tight">
                We deliver profound results,{' '}
                <span className="font-light italic text-brand-mocha" style={{ fontFamily: "'Playfair Display', serif" }}>
                  not just elegant reports.
                </span>
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-brand-mocha mb-10 font-light leading-relaxed">
                Our approach is deeply collaborative and fundamentally different. We work alongside your teams to embed critical capabilities and ensure the transformation lasts long after our engagement concludes.
              </motion.p>
              <motion.ul variants={fadeInUp} className="space-y-5 mb-12">
                {[
                  'Proprietary methodologies backed by vast data lakes',
                  'Unparalleled global network of industry experts',
                  'Relentless focus on measurable, sustainable impact',
                  'End-to-end execution support from strategy to scale',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="text-brand-accent w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span className="text-base text-brand-walnut font-medium">{item}</span>
                  </li>
                ))}
              </motion.ul>
              <motion.div variants={fadeInUp}>
                <Link to="/about" className="btn-secondary">
                  Get to know our leadership <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Case Studies ─────────────────────────────────── */}
      <section className="section-padding bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=30&w=1200')] bg-cover bg-center" />
        <div className="container-custom relative z-10">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="mb-14"
          >
            <motion.p variants={fadeInUp} className="text-brand-accentGlow font-bold tracking-widest uppercase text-xs mb-4">
              Impact in Action
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-bold text-white tracking-tight">
              Proven{' '}
              <span className="font-light italic text-brand-accentGlow" style={{ fontFamily: "'Playfair Display', serif" }}>
                transformations.
              </span>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Global Bank Digitization',      desc: 'How we helped a tier-1 bank migrate 80% of its legacy systems to cloud, reducing operational costs by $200M annually.', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200' },
              { title: 'Automotive Supply Chain Pivot', desc: 'Restructuring a global supply chain to improve resilience, resulting in a 45% reduction in lead times.', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200' },
            ].map((study, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.8, delay: idx * 0.18 }}
                className="group relative aspect-[16/10] overflow-hidden rounded-sm cursor-pointer"
              >
                <img
                  src={study.img} alt={study.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-bold text-white mb-3">{study.title}</h3>
                  <p className="text-gray-300 mb-5 max-w-sm font-light text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{study.desc}</p>
                  <span className="text-brand-accentGlow uppercase tracking-widest text-xs font-bold flex items-center gap-2">
                    Read Case Study <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Global Stats ─────────────────────────────────── */}
      <section className="section-padding bg-brand-cream">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <p className="section-label">Global Footprint</p>
            <h2 className="text-4xl md:text-5xl font-bold text-brand-espresso tracking-tight">Scale without borders.</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-brand-sand border border-brand-sand">
            {[
              { num: '50+',  label: 'Global Offices',   icon: Globe    },
              { num: '10k+', label: 'Strategy Experts', icon: Users    },
              { num: '$50B+',label: 'Value Created',    icon: Activity },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }}
                className="bg-brand-cream p-12 text-center flex flex-col items-center group hover:bg-brand-linen transition-colors"
              >
                <stat.icon className="w-8 h-8 text-brand-accent mb-6 group-hover:scale-110 transition-transform" />
                <div className="text-5xl md:text-6xl font-bold text-brand-espresso tracking-tighter mb-3">{stat.num}</div>
                <div className="text-xs uppercase tracking-widest font-bold text-brand-mocha">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────── */}
      <section className="section-padding bg-brand-cream-alt border-y border-brand-sand">
        <div className="container-custom">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          >
            <motion.p variants={fadeInUp} className="section-label text-center">Client Success</motion.p>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold tracking-tight mb-20 text-center text-brand-espresso">
              Endorsements of{' '}
              <span className="font-light italic text-brand-mocha" style={{ fontFamily: "'Playfair Display', serif" }}>excellence</span>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: 'Sarah Jenkins',    role: 'CEO, Global Tech',     quote: "My Consulting Limited didn't just give us a strategy; they fundamentally rewired how we think about digital transformation. Their impact has been monumental." },
                { name: 'David Chen',       role: 'CFO, Horizon Energy',  quote: 'The depth of analytical rigor they brought to our M&A strategy was unmatched. They identified synergies we had completely overlooked.' },
                { name: 'Elena Rodriguez',  role: 'COO, Apex Retail',     quote: 'In a period of immense disruption, their team provided the clarity and operational blueprint needed to stabilize and ultimately accelerate our growth.' },
              ].map((t, i) => (
                <motion.div
                  variants={fadeInUp} key={i}
                  className="cream-card p-8 hover:shadow-lg"
                >
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-brand-accent text-brand-accent" />)}
                  </div>
                  <p className="text-brand-walnut text-base leading-relaxed mb-8 font-light italic">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3 pt-5 border-t border-brand-sand">
                    <img src={`https://i.pravatar.cc/150?img=${i + 12}`} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <h4 className="font-bold text-brand-espresso text-sm">{t.name}</h4>
                      <p className="text-xs uppercase tracking-widest text-brand-ash mt-0.5">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Latest Insights ──────────────────────────────── */}
      <section className="section-padding bg-brand-cream">
        <div className="container-custom">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          >
            <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6">
              <div className="max-w-2xl">
                <motion.p variants={fadeInUp} className="section-label">Latest Thinking</motion.p>
                <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold text-brand-espresso tracking-tight">
                  Perspectives for leaders
                </motion.h2>
              </div>
              <motion.div variants={fadeInUp}>
                <Link to="/insights" className="hidden md:inline-flex items-center gap-2 text-brand-accent font-bold text-sm uppercase tracking-widest hover:text-brand-accentHover transition-colors border-b border-brand-accent pb-1 group">
                  View all insights <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800', topic: 'Artificial Intelligence', title: 'The Generative AI Imperative for CEOs',    date: 'May 2026' },
                { img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800', topic: 'Sustainability',          title: 'Navigating the Net-Zero Transition',      date: 'April 2026' },
                { img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800', topic: 'Future of Work',          title: 'Redesigning the Talent Experience',       date: 'March 2026' },
              ].map((article, idx) => (
                <motion.div variants={fadeInUp} key={idx}>
                  <Link to="/insights" className="group block h-full">
                    <div className="overflow-hidden rounded-sm mb-5 shadow-md relative aspect-[4/3]">
                      <img
                        src={article.img} alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4 bg-brand-accent/90 backdrop-blur px-3 py-1 text-xs font-bold text-white uppercase tracking-wide">
                        {article.topic}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-brand-espresso mb-3 group-hover:text-brand-accent transition-colors leading-snug">{article.title}</h3>
                    <div className="flex justify-between items-center border-t border-brand-sand pt-4">
                      <span className="text-brand-ash text-xs font-bold uppercase tracking-widest">{article.date}</span>
                      <ArrowRight className="h-4 w-4 text-brand-accent group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 text-center md:hidden">
              <Link to="/insights" className="btn-secondary w-full">View all insights</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="section-padding bg-brand-cream-alt border-t border-brand-sand text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-full bg-brand-accent/6 blur-[100px] pointer-events-none" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight max-w-4xl mx-auto leading-tight text-brand-espresso">
              Ready to shape the future <br />
              <span className="font-light italic text-brand-accent" style={{ fontFamily: "'Playfair Display', serif" }}>
                of your enterprise?
              </span>
            </h2>
            <p className="text-lg md:text-xl mb-12 text-brand-mocha max-w-2xl mx-auto font-light">
              Connect with our experts today to discuss how we can help you achieve extraordinary results.
            </p>
            <Link to="/contact" className="btn-primary">
              Contact Us Today <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
