import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const Contact = ({ onRequestDemo }) => {
  return (
    <section id="contact" className="py-20 bg-[#fafaf9] relative overflow-hidden">
      <div className="container relative z-10">
        <div className="glass-card-static p-8 md:p-14 border border-slate-200 text-center relative overflow-hidden shadow-xl bg-white">
          {/* Ambient Glow */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full badge-emerald text-xs font-bold uppercase tracking-wider mb-4"
          >
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Transform Municipal Infrastructure Today</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight"
          >
            Ready to make sanitation smarter?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Bring real-time visibility, accountability and intelligent operations to public sanitation across smart city hubs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <button onClick={onRequestDemo} className="btn-primary text-base px-8 py-3.5">
              <span>Request a Demo</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <a href="#platform" className="btn-secondary text-base px-8 py-3.5">
              <span>Explore Sanitrax</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
