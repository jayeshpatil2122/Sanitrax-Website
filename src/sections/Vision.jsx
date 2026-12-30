import React from 'react';
import { motion } from 'framer-motion';
import { Globe, ArrowRight } from 'lucide-react';

const Vision = ({ onRequestDemo }) => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-[#fafaf9] via-white to-[#fafaf9] relative overflow-hidden text-center border-y border-slate-200/80">
      {/* Background Smart Grid Canvas */}
      <div className="absolute inset-0 bg-grid-pattern-light opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container relative z-10 max-w-4xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full badge-emerald text-xs font-bold uppercase tracking-wider"
        >
          <Globe className="w-4 h-4 text-emerald-600" />
          <span>Our Strategic Vision</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight"
        >
          Cleaner infrastructure.{' '}
          <span className="text-gradient-emerald">Smarter cities.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
        >
          Sanitrax is building a connected infrastructure layer for public sanitation — making every toilet more visible, responsive and accountable.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="pt-4 flex flex-wrap justify-center gap-4"
        >
          <button onClick={onRequestDemo} className="btn-primary text-base">
            <span>Partner With Sanitrax</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Vision;
