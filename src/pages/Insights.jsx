import React from 'react';
import { BookOpen, PlayCircle, Podcast, ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Insights = () => {
  const fadeInUp = {
    hidden:  { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
  };
  const staggerContainer = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.14 } },
  };

  const featuredInsight = {
    topic:    'Artificial Intelligence',
    title:    'The Generative AI Imperative for the C-Suite',
    desc:     'Discover how industry leaders are leveraging generative AI to secure a massive competitive edge, radically optimize operations, and unlock entirely new revenue streams in a rapidly changing landscape.',
    author:   'Dr. Marcus Johnson, Global Head of AI',
    date:     'May 15, 2026',
    readTime: '12 min read',
    img:      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=85&w=1600',
  };

  const insights = [
    { type: 'Whitepaper', topic: 'Sustainability',    title: 'Navigating the Net-Zero Transition in Heavy Manufacturing',    date: 'April 28, 2026', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800' },
    { type: 'Report',     topic: 'Future of Work',    title: 'Redesigning the Talent Experience for the Hybrid Era',         date: 'March 10, 2026', img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800' },
    { type: 'Podcast',    topic: 'Supply Chain',      title: 'Building Resilience Against Unprecedented Global Shocks',      date: 'Feb 22, 2026',   img: 'https://images.unsplash.com/photo-1586528116311-ad8ed7c663be?auto=format&fit=crop&q=80&w=800' },
    { type: 'Video',      topic: 'Digital Strategy',  title: 'The Next Era of Decentralized Cloud Architecture',             date: 'Jan 15, 2026',   img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800' },
  ];

  const typeIcon = { Whitepaper: Download, Report: BookOpen, Podcast, Video: PlayCircle };

  return (
    <div className="w-full flex flex-col bg-brand-cream text-brand-espresso">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="page-hero bg-brand-cream-alt border-b border-brand-sand">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-accent/6 rounded-full blur-[140px]" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl">
            <motion.span variants={fadeInUp} className="label-tag mb-6 inline-block">Insights & Research</motion.span>
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tighter text-brand-espresso leading-[1.05]">
              Perspectives for <br />
              <span className="font-light italic text-brand-mocha" style={{ fontFamily: "'Playfair Display', serif" }}>
                visionary leaders.
              </span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-brand-mocha font-light leading-relaxed max-w-3xl">
              Proprietary research, profound insights, and rigorous analysis on the most critical issues shaping the future of global business.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Featured Report ──────────────────────────────── */}
      <section className="section-padding-sm bg-brand-cream">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="group relative rounded-sm overflow-hidden shadow-2xl cursor-pointer border border-brand-sand"
          >
            {/* Image — full opacity, gradient for text readability only */}
            <img
              src={featuredInsight.img} alt={featuredInsight.title}
              className="w-full h-[380px] md:h-[520px] lg:h-[640px] object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

            <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 lg:p-14 z-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-block py-1.5 px-4 bg-brand-accent text-white font-bold text-xs uppercase tracking-widest">
                  Featured Report
                </span>
                <span className="text-white/80 text-xs font-bold uppercase tracking-widest">{featuredInsight.topic}</span>
              </div>
              <h2 className="text-2xl md:text-4xl lg:text-6xl font-bold text-white mb-4 leading-tight max-w-5xl">
                {featuredInsight.title}
              </h2>
              <p className="text-base md:text-xl text-white/75 mb-6 max-w-3xl leading-relaxed hidden md:block font-light">
                {featuredInsight.desc}
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/20 pt-5">
                <div className="flex flex-wrap items-center text-white/80 text-sm gap-2 md:gap-3">
                  <span className="font-semibold">{featuredInsight.author}</span>
                  <span className="opacity-40">|</span>
                  <span className="font-light">{featuredInsight.date}</span>
                  <span className="opacity-40">|</span>
                  <span className="font-light">{featuredInsight.readTime}</span>
                </div>
                <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand-accentGlow hover:text-white transition-colors">
                  Read Report <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Publications Grid ─────────────────────────────── */}
      <section className="pb-20 md:pb-28 bg-brand-cream">
        <div className="container-custom">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 border-b border-brand-sand pb-6 gap-4">
              <motion.h3 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-brand-espresso tracking-tight">
                Latest Publications
              </motion.h3>
              <motion.div variants={fadeInUp} className="flex gap-4 md:gap-6 text-xs font-bold uppercase tracking-widest text-brand-mocha">
                {['All', 'Articles', 'Reports', 'Podcasts'].map((f) => (
                  <button key={f} className={`hover:text-brand-accent transition-colors ${f === 'All' ? 'text-brand-accent' : ''}`}>{f}</button>
                ))}
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {insights.map((insight, idx) => {
                const Icon = typeIcon[insight.type] || BookOpen;
                return (
                  <motion.div variants={fadeInUp} key={idx}>
                    <Link
                      to="#"
                      className="group flex flex-col h-full cream-card overflow-hidden hover:border-brand-accent/40"
                    >
                      {/* Image — full visibility */}
                      <div className="overflow-hidden relative">
                        <img
                          src={insight.img} alt={insight.title}
                          className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="bg-brand-accent text-white text-xs font-bold uppercase tracking-wide py-1 px-2.5">
                            {insight.topic}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 flex flex-col flex-grow">
                        <h4 className="text-base font-bold text-brand-espresso mb-4 group-hover:text-brand-accent transition-colors leading-snug flex-grow">{insight.title}</h4>
                        <div className="flex justify-between items-center border-t border-brand-sand pt-3 mt-auto">
                          <div className="flex items-center gap-1.5 text-brand-mocha text-xs font-bold uppercase tracking-widest">
                            <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                            <span className="text-brand-walnut">{insight.type}</span>
                            <span className="text-brand-ash">· {insight.date}</span>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-brand-accent group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Subscribe ─────────────────────────────────────── */}
      <section className="section-padding bg-brand-cream-alt text-brand-espresso text-center relative overflow-hidden border-t border-brand-sand">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-full bg-brand-accent/5 blur-[100px] pointer-events-none" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight leading-tight">
              Stay ahead of the curve.
            </h2>
            <p className="text-lg mb-10 text-brand-mocha font-light">
              Subscribe to receive our latest insights, reports, and perspectives directly to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row max-w-lg mx-auto gap-3">
              <input
                type="email"
                placeholder="Business Email Address"
                className="flex-grow px-5 py-4 bg-brand-cream border border-brand-sand focus:outline-none focus:border-brand-accent text-brand-espresso text-sm transition-colors shadow-sm placeholder:text-brand-ash rounded-sm"
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Insights;
