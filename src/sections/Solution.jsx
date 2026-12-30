import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Cpu, Wifi, Cloud, Brain, LayoutDashboard, Wrench, Users, CheckCircle2 } from 'lucide-react';

const Solution = () => {
  const [activeStep, setActiveStep] = useState(0);

  const solutionNodes = [
    { id: 'sensors', name: 'Sensors', desc: 'Hardware monitoring PIR usage, gas levels (MQ-135), water level, and ultrasonic dustbin levels.', icon: Cpu },
    { id: 'iot', name: 'ESP32 / IoT', desc: 'ESP32 microcontroller processing signals and transmitting encrypted telemetry.', icon: Wifi },
    { id: 'platform', name: 'Sanitrax Platform', desc: 'High-availability cloud data pipeline ingesting live telemetry every few seconds.', icon: Cloud },
    { id: 'intelligence', name: 'Real-Time AI', desc: 'Algorithms analyzing usage patterns, odor thresholds, and predictive cleaning triggers.', icon: Brain },
    { id: 'dashboard', name: 'Dashboard', desc: 'Centralized command center for municipal officers with real-time map and analytics.', icon: LayoutDashboard },
    { id: 'worker', name: 'Worker App', desc: 'Automated task dispatching with SLA timers and proof-of-work upload.', icon: Wrench },
    { id: 'citizen', name: 'Citizen App', desc: 'Transparent toilet finder, live status index, and instant complaint tracking.', icon: Users },
  ];

  const highlights = [
    { title: 'Real-time Monitoring', desc: 'Instant status updates on water, usage, and air quality.' },
    { title: 'Smart Alerts', desc: 'Automated triggers for low water or high odor conditions.' },
    { title: 'Complaint Management', desc: 'Direct citizen issue logging with GPS and image tags.' },
    { title: 'Worker Operations', desc: 'Priority-based task assignments and photo verification.' },
    { title: 'Analytics', desc: 'In-depth usage statistics and contractor performance audits.' },
    { title: 'Data-driven Maintenance', desc: 'Predictive cleaning schedules based on actual footfall.' },
  ];

  return (
    <section id="solutions" className="section-padding bg-white relative">
      <div className="container relative z-10">
        <SectionHeading
          tag="The Sanitrax Solution"
          title="Sanitation, connected."
          subtitle="Sanitrax transforms physical public toilets into connected, intelligent nodes — bridging physical hardware, cloud intelligence, and frontline workers."
          badgeColor="emerald"
        />

        {/* Large Interactive Pipeline Diagram */}
        <div className="glass-card p-6 md:p-8 mb-12 border-slate-200 relative overflow-hidden bg-slate-50/50">
          <div className="text-center mb-8">
            <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200">
              Interactive End-to-End Pipeline
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-7 gap-3 relative z-10">
            {solutionNodes.map((node, index) => {
              const IconComponent = node.icon;
              const isSelected = activeStep === index;
              return (
                <div
                  key={node.id}
                  onClick={() => setActiveStep(index)}
                  className={`p-4 rounded-xl cursor-pointer text-center transition-all duration-300 flex flex-col items-center justify-between border ${
                    isSelected
                      ? 'bg-gradient-to-b from-emerald-50 to-teal-50 border-emerald-500 shadow-md scale-105'
                      : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 ${isSelected ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-100 text-emerald-700'}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="text-xs font-bold text-slate-900 mb-1">{node.name}</div>
                  <div className="text-[10px] text-emerald-700 font-mono">Step 0{index + 1}</div>
                </div>
              );
            })}
          </div>

          {/* Detailed Display of Selected Pipeline Step */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-6 bg-white border border-slate-200 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                {React.createElement(solutionNodes[activeStep].icon, { className: 'w-6 h-6' })}
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">
                  Step 0{activeStep + 1}: {solutionNodes[activeStep].name}
                </h4>
                <p className="text-sm text-slate-600">{solutionNodes[activeStep].desc}</p>
              </div>
            </div>
            <div className="text-xs font-mono text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 shrink-0">
              Live Flow Active
            </div>
          </motion.div>
        </div>

        {/* 6 Key Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-card p-6 flex gap-4 items-start"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0 mt-1">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900 mb-1">{item.title}</h4>
                <p className="text-slate-600 text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solution;
