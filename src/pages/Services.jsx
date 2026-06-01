import React from 'react';
import { ArrowRight, BarChart2, Briefcase, Cpu, Shield, Users, Zap, CheckCircle2, Search, Target, Globe, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Services = () => {
  const fadeInUp = {
    hidden:  { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
  };
  const staggerContainer = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.14 } },
  };

  const servicesList = [
    {
      id: 'strategy',
      title: 'Corporate Strategy & Innovation',
      icon: Briefcase,
      desc: 'Navigate uncertainty and position your organization for sustained, profitable growth. We help visionary executives define their strategic vision and execute with unparalleled precision. In a world of unprecedented disruption, our rigorous analytical approach provides the clarity needed to win.',
      methodology: 'Our proprietary strategy framework integrates deep market analytics, competitive wargaming, and scenario planning to stress-test every strategic move.',
      features: ['Growth & Portfolio Strategy', 'Corporate Finance', 'M&A and Divestitures', 'Pricing & Margin Optimization'],
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=85&w=1200',
    },
    {
      id: 'digital',
      title: 'Digital & AI Transformation',
      icon: Cpu,
      desc: 'Harness the power of emerging technologies to reinvent business models, optimize operations, and create compelling customer experiences. We move far beyond buzzwords to implement scalable technology ecosystems that drive measurable business value.',
      methodology: 'We deploy an end-to-end digital lifecycle approach, starting from rapid prototyping to full-scale enterprise deployment and capability building.',
      features: ['Digital Business Strategy', 'Applied AI & GenAI', 'Enterprise Architecture', 'Data & Analytics Fabric'],
      img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=85&w=1200',
    },
    {
      id: 'operations',
      title: 'Global Operations & Supply Chain',
      icon: Zap,
      desc: 'Build resilient, hyper-efficient operations that deliver massive competitive advantage. We optimize the entire value chain from procurement to last-mile delivery, ensuring your enterprise can withstand global shocks and capitalize on systemic efficiency gains.',
      methodology: 'Using advanced digital twins and predictive analytics, we model entire supply networks to identify vulnerabilities and optimize flow.',
      features: ['Supply Chain Resilience', 'Strategic Procurement', 'Next-Gen Manufacturing', 'Service Operations'],
      img: 'https://images.unsplash.com/photo-1586528116311-ad8ed7c663be?auto=format&fit=crop&q=85&w=1200',
    },
    {
      id: 'organization',
      title: 'Organization, Talent & Culture',
      icon: Users,
      desc: 'Unlock the full potential of your workforce. We guide organizations through profound cultural transformations, agile operating model design, and forward-looking talent strategy. Because the most brilliant strategies are only as good as the people executing them.',
      methodology: 'We leverage behavioral science and organizational network analysis to map influence and accelerate cultural adoption.',
      features: ['Agile Operating Models', 'Transformational Change', 'Talent Strategy', 'Executive Development'],
      img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=85&w=1200',
    },
  ];

  return (
    <div className="w-full flex flex-col bg-brand-cream text-brand-espresso">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="page-hero bg-brand-cream-alt border-b border-brand-sand">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-accent/6 rounded-full blur-[140px]" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl">
            <motion.span variants={fadeInUp} className="label-tag mb-6 inline-block">Our Capabilities</motion.span>
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tighter text-brand-espresso leading-[1.05]">
              Transformative solutions for{' '}<br />
              <span className="font-light italic text-brand-mocha" style={{ fontFamily: "'Playfair Display', serif" }}>
                complex challenges.
              </span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-brand-mocha font-light leading-relaxed max-w-3xl">
              Comprehensive consulting solutions designed to solve your most deeply entrenched challenges, drive operational excellence, and unlock unprecedented global growth.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Methodology Banner ────────────────────────────── */}
      <section className="py-10 md:py-14 bg-brand-linen border-b border-brand-sand">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x divide-brand-sand">
            {[
              { icon: Search, label: 'Rigorous Analysis',  desc: 'Data-driven insights over intuition.' },
              { icon: Target, label: 'Strategic Focus',    desc: 'Targeting high-impact value levers.' },
              { icon: Globe,  label: 'Global Scale',       desc: 'Seamless execution across borders.' },
              { icon: Award,  label: 'Measurable Impact',  desc: 'Accountability to bottom-line results.' },
            ].map(({ icon: Icon, label, desc }, i) => (
              <div key={i} className="px-6 group text-center md:text-left">
                <Icon className="w-7 h-7 text-brand-accent mb-3 mx-auto md:mx-0 group-hover:scale-110 transition-transform" />
                <h4 className="text-brand-espresso font-bold mb-1 text-sm">{label}</h4>
                <p className="text-xs text-brand-mocha font-light leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services Detail ──────────────────────────────── */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-col space-y-24 md:space-y-32">
            {servicesList.map((service, index) => (
              <motion.div
                key={service.id}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={staggerContainer}
                className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-start lg:items-center gap-10 lg:gap-16`}
              >
                {/* Image */}
                <motion.div variants={fadeInUp} className="w-full lg:w-1/2 relative group pb-10 md:pb-8">
                  <div className="absolute -inset-2 bg-gradient-to-br from-brand-sand/60 to-brand-linen/40 rounded-sm" />
                  <div className="relative overflow-hidden rounded-sm shadow-lg">
                    <img
                      src={service.img} alt={service.title}
                      className="w-full aspect-[4/3] lg:h-[460px] lg:aspect-auto object-cover group-hover:scale-[1.03] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-brand-accent/8 to-transparent opacity-60" />
                  </div>
                  {/* Floating icon badge */}
                  <div className="absolute bottom-0 left-4 bg-brand-cream p-5 shadow-xl border border-brand-sand rounded-sm hidden md:flex items-center justify-center z-10">
                    <service.icon className="w-9 h-9 text-brand-accent" />
                  </div>
                </motion.div>

                {/* Content */}
                <motion.div variants={fadeInUp} className="w-full lg:w-1/2">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-brand-linen border border-brand-sand text-brand-accent mb-7 md:hidden">
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-brand-espresso mb-6 tracking-tight leading-tight">{service.title}</h2>
                  <p className="text-lg text-brand-mocha mb-8 font-light leading-relaxed">{service.desc}</p>

                  <div className="mb-8 p-5 bg-brand-linen border border-brand-sand border-l-4 border-l-brand-accent rounded-r-sm">
                    <h4 className="text-xs uppercase tracking-widest text-brand-accent font-bold mb-2">Our Methodology</h4>
                    <p className="text-brand-walnut font-light italic text-sm leading-relaxed">"{service.methodology}"</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" />
                        <span className="text-sm font-medium text-brand-walnut">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand-accent border-b border-brand-accent/40 pb-1.5 hover:text-brand-accentHover hover:border-brand-accentHover transition-colors group"
                  >
                    Discuss this capability <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Specialized Practices ─────────────────────────── */}
      <section className="section-padding bg-brand-cream-alt border-y border-brand-sand">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-brand-espresso mb-5 tracking-tight">Specialized Practices</h2>
            <p className="text-xl text-brand-mocha font-light">Deep expertise in highly regulated and specialized domains.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: Shield,    title: 'Risk & Compliance',         desc: 'Protect intrinsic value by proactively managing operational, financial, and cyber risk in an increasingly complex regulatory environment.' },
              { icon: BarChart2, title: 'Performance Improvement',   desc: 'Drive rapid, highly sustainable improvements in cash flow, working capital, and overall enterprise financial performance.' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                className="cream-card p-10 hover:shadow-lg"
              >
                <Icon className="w-10 h-10 text-brand-accent mb-7" />
                <h3 className="text-2xl font-bold text-brand-espresso mb-4">{title}</h3>
                <p className="text-brand-mocha text-lg font-light leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="section-padding bg-brand-cream text-brand-espresso text-center relative overflow-hidden border-t border-brand-sand">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-full bg-brand-accent/5 blur-[100px] pointer-events-none" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight max-w-4xl mx-auto leading-tight">
              Ready to drive <br />
              <span className="font-light italic text-brand-accent" style={{ fontFamily: "'Playfair Display', serif" }}>transformation?</span>
            </h2>
            <p className="text-xl mb-14 text-brand-mocha max-w-2xl mx-auto font-light">
              Connect with our global team of experts to discuss how we can partner to achieve your strategic objectives.
            </p>
            <Link to="/contact" className="btn-primary">
              Contact Our Experts <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
