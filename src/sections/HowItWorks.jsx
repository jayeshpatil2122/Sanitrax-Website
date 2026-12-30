import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Cpu, Radio, Server, Brain, BellRing, Wrench, BarChart3, MessageSquare } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    { num: '01', title: 'Sensors collect data', icon: Cpu, desc: 'PIR motion, MQ-135 gas, float, and ultrasonic sensors continuously monitor facility parameters.' },
    { num: '02', title: 'ESP32 processes & transmits', icon: Radio, desc: 'Microcontroller packages analog/digital signals into encrypted payload packets over Wi-Fi/GSM.' },
    { num: '03', title: 'Sanitrax receives information', icon: Server, desc: 'Cloud data pipeline ingests raw telemetry streams with sub-second latency.' },
    { num: '04', title: 'System analyzes conditions', icon: Brain, desc: 'AI algorithms compute the Hygiene Index, evaluate footfall trends, and detect anomalies.' },
    { num: '05', title: 'Alerts generated when needed', icon: BellRing, desc: 'Smart threshold triggers send immediate alerts for low water, high odor, or missing telemetry.' },
    { num: '06', title: 'Workers receive actionable tasks', icon: Wrench, desc: 'Field mobile app dispatches priority maintenance tickets to the nearest available cleaning crew.' },
    { num: '07', title: 'Authorities monitor performance', icon: BarChart3, desc: 'Municipal officers view real-time GIS maps, response SLA timers, and compliance metrics.' },
    { num: '08', title: 'Citizens report problems', icon: MessageSquare, desc: 'Public users scan facility QR codes to submit instant feedback, rating, or photo reports.' },
  ];

  return (
    <section id="how-it-works" className="section-padding bg-white relative">
      <div className="container relative z-10">
        <SectionHeading
          tag="Step-by-Step Workflow"
          title="How Sanitrax Works"
          subtitle="From hardware sensing on the ground to municipal intelligence and citizen satisfaction — an integrated 8-step operating cycle."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="glass-card p-6 relative flex flex-col justify-between group hover:border-emerald-500/50"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-emerald-600 font-mono">{step.num}</span>
                    <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">{step.desc}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] font-mono text-emerald-700 uppercase tracking-widest">
                  Sanitrax Cycle Step {step.num}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
