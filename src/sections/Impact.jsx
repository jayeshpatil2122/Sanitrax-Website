import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { CheckCircle2, Clock, Users, Eye, Droplet, ShieldCheck } from 'lucide-react';

const Impact = () => {
  const categories = [
    {
      id: 'cleanliness',
      title: 'Cleanliness Standards',
      icon: CheckCircle2,
      metric: '98.4%',
      label: 'Target Hygiene Index score',
      desc: 'Maintains optimal sanitation levels by detecting odor and waste buildup before public complaints arise.',
    },
    {
      id: 'response',
      title: 'Maintenance Response',
      icon: Clock,
      metric: '< 20 Mins',
      label: 'Average alert-to-dispatch time',
      desc: 'Automated notification engine reduces reaction times from days to minutes.',
    },
    {
      id: 'engagement',
      title: 'Citizen Engagement',
      icon: Users,
      metric: '100%',
      label: 'Geotagged transparency',
      desc: 'Enables citizens to inspect toilet status and track complaint resolutions in real-time.',
    },
    {
      id: 'visibility',
      title: 'Operational Visibility',
      icon: Eye,
      metric: '24/7',
      label: 'Continuous GIS telemetry',
      desc: 'Gives municipal administrators complete real-time mapping of all public sanitation assets.',
    },
    {
      id: 'resource',
      title: 'Resource Awareness',
      icon: Droplet,
      metric: 'Zero',
      label: 'Dry toilet instances',
      desc: 'Monitors overhead water tanks and electricity supply continuously to prevent facility shutdown.',
    },
    {
      id: 'accountability',
      title: 'Contractor Accountability',
      icon: ShieldCheck,
      metric: '100%',
      label: 'Verified proof-of-work',
      desc: 'Requires mandatory timestamped before/after photo logs for contractor payment auditing.',
    },
  ];

  return (
    <section id="impact" className="section-padding bg-[#fafaf9] relative">
      <div className="container relative z-10">
        <SectionHeading
          tag="Measurable Outcomes"
          title="Designed for Real-World Sanitation Impact"
          subtitle="Sanitrax transforms public sanitation management into an accountable, data-backed utility for municipal governance."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="glass-card p-6 border-slate-200 hover:border-emerald-500/50 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    PLATFORM METRIC
                  </span>
                </div>

                <div className="text-3xl font-black font-mono mb-1 text-gradient-emerald">
                  {cat.metric}
                </div>
                <div className="text-sm font-bold text-slate-900 mb-2">{cat.title}</div>
                <div className="text-xs text-emerald-700 font-mono font-bold mb-3">{cat.label}</div>
                <p className="text-slate-600 text-xs leading-relaxed">{cat.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Impact;
