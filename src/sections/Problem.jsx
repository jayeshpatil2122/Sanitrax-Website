import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { EyeOff, Clock, DropletOff, FileText, AlertTriangle } from 'lucide-react';

const Problem = () => {
  const [activeCard, setActiveCard] = useState(0);

  const problems = [
    {
      num: '01',
      id: 'poor-monitoring',
      icon: EyeOff,
      title: 'Poor Monitoring',
      short: 'Authorities often lack real-time visibility into toilet conditions.',
      detail: 'Without IoT telemetry, municipal officers depend on manual inspections or public complaints to know if a public toilet is dry or unhygienic.',
      impact: 'Lack of telemetry = Silent infrastructure breakdown',
    },
    {
      num: '02',
      id: 'delayed-maintenance',
      icon: Clock,
      title: 'Delayed Maintenance',
      short: 'Problems are discovered after complaints instead of being identified early.',
      detail: 'Reaction times stretch into days because there is no automated dispatch system. Odor build-up and broken water pumps go unnoticed.',
      impact: 'Reactive response = Degraded public trust',
    },
    {
      num: '03',
      id: 'resource-waste',
      icon: DropletOff,
      title: 'Resource Waste',
      short: 'Water, cleaning resources and manpower are difficult to monitor efficiently.',
      detail: 'Cleaning crews operate on fixed timetables regardless of footfall volume, causing over-cleaning in low-use units and neglect in high-use units.',
      impact: 'Unoptimized routes = High operational expenditure',
    },
    {
      num: '04',
      id: 'transparency-gaps',
      icon: FileText,
      title: 'Transparency Gaps',
      short: 'Without measurable monitoring and accountability, maintenance quality can vary.',
      detail: 'Sanitation contractors lack verified proof of work logs, timestamped attendance, and objective hygiene metrics required for quality audits.',
      impact: 'No verified proof = Inconsistent sanitation quality',
    },
  ];

  return (
    <section id="problem" className="section-padding bg-[#fafaf9] relative">
      <div className="container relative z-10">
        <SectionHeading
          tag="The Challenge"
          title="Why public sanitation still feels invisible."
          subtitle="Traditional public toilet management suffers from unmeasured operations, delayed response cycles, and lack of verified data across urban centers."
          badgeColor="amber"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((item, index) => {
            const Icon = item.icon;
            const isSelected = activeCard === index;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setActiveCard(index)}
                className={`glass-card p-6 cursor-pointer relative flex flex-col justify-between transition-all duration-300 ${
                  isSelected ? 'border-amber-500/50 bg-white shadow-xl shadow-amber-500/10 -translate-y-1' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xl font-black font-mono text-amber-600">{item.num}</span>
                    <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-sm mb-4 leading-relaxed">{item.short}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 mt-2">
                  <div className="text-xs font-mono text-amber-700 flex items-center gap-1.5 font-semibold">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {item.impact}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Problem;
