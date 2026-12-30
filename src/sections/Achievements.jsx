import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Trophy, Star, Sparkles } from 'lucide-react';

const Achievements = () => {
  return (
    <section id="achievements" className="section-padding bg-white relative">
      <div className="container relative z-10">
        <SectionHeading
          tag="Recognition & Awards"
          title="Validated by Asia's Top Pitch Forum"
          subtitle="Sanitrax earned First Prize at Asia's largest business model competition organized by E-Cell, IIT Bombay."
          badgeColor="amber"
        />

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 md:p-12 rounded-3xl relative overflow-hidden bg-gradient-to-br from-amber-500/10 via-white to-amber-50/60 border border-amber-300 shadow-xl text-center space-y-6"
          >
            <div className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] font-black uppercase tracking-wider px-4 py-1.5 rounded-bl-2xl flex items-center gap-1 font-mono">
              <Star className="w-3.5 h-3.5 fill-current" /> TOP AWARD WINNER
            </div>

            <div className="w-20 h-20 rounded-3xl bg-amber-500 text-white flex items-center justify-center mx-auto font-bold shadow-lg shadow-amber-500/30">
              <Trophy className="w-10 h-10" />
            </div>

            <div>
              <div className="text-xs font-mono font-bold text-amber-700 uppercase tracking-widest mb-2">
                NATIONAL STARTUP PITCH WINNER
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-2">
                1st Prize — Eureka!
              </h3>
              <div className="text-lg font-bold text-slate-700">
                E-Cell IIT Bombay Startup Pitch Competition
              </div>
            </div>

            <p className="text-slate-600 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
              Awarded First Place among top national IoT, GovTech, and Smart City innovations at Asia’s flagship startup competition.
            </p>

            <div className="pt-4 border-t border-amber-200/80 inline-flex items-center gap-2 text-xs font-mono font-bold text-amber-800">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Official Pitch Winner • IIT Bombay E-Cell</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
