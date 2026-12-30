import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Eye, Bell, Users, ShieldCheck, Cpu, BarChart2 } from 'lucide-react';

const WhySanitrax = () => {
  const differentiators = [
    {
      icon: Eye,
      title: 'Real-Time Visibility',
      desc: 'Replaces periodic manual inspections with continuous hardware telemetry streams, ensuring zero blind spots across public sanitation assets.',
    },
    {
      icon: Bell,
      title: 'Smart Alerts',
      desc: 'Automated triggers for low water, high odor, or waste bin overflow ensure instant issue notification before public disruption.',
    },
    {
      icon: Users,
      title: 'Citizen Participation',
      desc: 'Bridges citizens and municipal authorities through instant QR complaint logging, ratings, and transparent resolution tracking.',
    },
    {
      icon: ShieldCheck,
      title: 'Worker Accountability',
      desc: 'Establishes verified proof-of-work with geotagged timestamps and before/after photo evidence for fair contractor evaluation.',
    },
    {
      icon: Cpu,
      title: 'Sensor Intelligence',
      desc: 'Combines multi-sensor hardware (PIR, MQ-135, Ultrasonic) into an integrated Hygiene Index for proactive incident prevention.',
    },
    {
      icon: BarChart2,
      title: 'Operational Analytics',
      desc: 'Generates automated executive BI reports visualising footfall trends, water consumption, and contractor SLA compliance.',
    },
  ];

  return (
    <section id="why-sanitrax" className="section-padding bg-white relative">
      <div className="container relative z-10">
        <SectionHeading
          tag="Core Value Proposition"
          title="Why Sanitrax?"
          subtitle="Sanitrax brings structure, accountability, and measurable intelligence to municipal public toilet infrastructure."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentiators.map((diff, index) => {
            const Icon = diff.icon;
            return (
              <motion.div
                key={diff.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="glass-card p-6 border-slate-200 hover:border-emerald-500/50 group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                  {diff.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">{diff.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhySanitrax;
