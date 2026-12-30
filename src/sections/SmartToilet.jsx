import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Wind, Droplets, Trash2, Users, Sparkles, Activity } from 'lucide-react';

const SmartToilet = () => {
  const [activeHotspot, setActiveHotspot] = useState(0);

  const hotspots = [
    {
      id: 'pir',
      name: 'PIR Motion Sensor',
      purpose: 'Usage Detection & Footfall Counter',
      top: '30%',
      left: '25%',
      icon: Users,
      telemetry: 'Footfall: 42 visits/hr',
      description: 'Detects human movement at the entrance and within cubicles. Tracks usage frequency to automatically schedule cleaning interventions after peak traffic.',
    },
    {
      id: 'mq135',
      name: 'MQ-135 Gas Sensor',
      purpose: 'Air Quality & Odor Monitoring',
      top: '20%',
      left: '70%',
      icon: Wind,
      telemetry: 'Ammonia: 12 PPM (Normal)',
      description: 'Measures airborne ammonia, sulfide, and benzene gas concentrations. Immediately alerts maintenance teams when odor levels exceed prescribed municipal standards.',
    },
    {
      id: 'water',
      name: 'Water Level Sensor',
      purpose: 'Water Level Telemetry',
      top: '15%',
      left: '45%',
      icon: Droplets,
      telemetry: 'Water Level: 92% Capacity',
      description: 'Conductivity/float sensor tracking main water reservoir volume in real-time to prevent dry toilet conditions and water pump failures.',
    },
    {
      id: 'dustbin',
      name: 'HC-SR04 Ultrasonic Sensor',
      purpose: 'Dustbin & Receptacle Level',
      top: '75%',
      left: '80%',
      icon: Trash2,
      telemetry: 'Bin Capacity: 45% Full',
      description: 'HC-SR04 ultrasonic transducer pointing inside sanitary waste bins to detect overflow risk and ensure timely clearance by sanitation workers.',
    },
    {
      id: 'cleaning',
      name: 'Smart Cleaning Trigger',
      purpose: 'Automated Sanitization Unit',
      top: '60%',
      left: '35%',
      icon: Sparkles,
      telemetry: 'Status: Auto-Ready',
      description: 'Integrates with automated flush valves and mist sprayers triggered automatically when footfall threshold or odor parameters require instant sanitization.',
    },
  ];

  const current = hotspots[activeHotspot];

  return (
    <section id="smart-toilet" className="section-padding bg-[#fafaf9] relative">
      <div className="container relative z-10">
        <SectionHeading
          tag="Hardware Deployment Blueprint"
          title="Inside the Sanitrax Smart Toilet"
          subtitle="Click on any sensor hotspot in our interactive facility diagram to view real-time hardware telemetry and operational functionality."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Side: Interactive Toilet Diagram Graphic with Hotspots */}
          <div className="lg:col-span-7">
            <div className="toilet-visual-container relative border border-slate-200 rounded-2xl overflow-hidden shadow-lg bg-white">
              {/* Background Diagram Grid Overlay */}
              <div className="absolute inset-0 bg-grid-pattern-light opacity-60" />

              {/* Facility Blueprint Mockup Graphics */}
              <div className="relative w-full h-[380px] md:h-[420px] flex items-center justify-center">
                {/* Stylized Toilet Blueprint Box */}
                <div className="w-5/6 h-5/6 border-2 border-dashed border-slate-300 rounded-2xl relative flex items-center justify-center bg-slate-50/80 p-6">
                  <div className="text-center space-y-2 pointer-events-none">
                    <div className="text-xs font-mono font-bold text-emerald-700 tracking-widest uppercase">
                      SANITRAX SMART FACILITY ARCHITECTURE
                    </div>
                    <div className="text-2xl font-black text-slate-900">PUBLIC SANITATION NODE</div>
                    <div className="text-xs text-slate-500 font-mono">ESP32 IoT Hub Connected</div>
                  </div>

                  {/* Hotspots mapped over visual coordinates */}
                  {hotspots.map((hs, index) => {
                    const isSelected = activeHotspot === index;
                    return (
                      <div
                        key={hs.id}
                        onClick={() => setActiveHotspot(index)}
                        style={{ top: hs.top, left: hs.left }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group"
                      >
                        <div
                          className={`hotspot-ring ${
                            isSelected ? 'scale-125 bg-emerald-600' : 'bg-white border-2 border-emerald-600'
                          }`}
                        >
                          <span className={`text-[10px] font-bold ${isSelected ? 'text-white' : 'text-emerald-700'}`}>
                            {index + 1}
                          </span>
                        </div>
                        <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-[10px] text-white font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                          {hs.name}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Detailed Hotspot Information Box */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass-card-static p-6 md:p-8 border border-slate-200 relative overflow-hidden bg-white shadow-xl"
              >
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                  <span className="text-xs font-mono text-emerald-700 font-bold uppercase tracking-wider">
                    HOTSPOT 0{activeHotspot + 1} OF 0{hotspots.length}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-mono font-bold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <Activity className="w-3.5 h-3.5" /> LIVE TELEMETRY
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                    {React.createElement(current.icon, { className: 'w-6 h-6' })}
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900">{current.name}</h3>
                    <div className="text-xs text-emerald-700 font-semibold">{current.purpose}</div>
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">{current.description}</p>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="text-xs font-mono text-slate-500 uppercase font-semibold">
                    Current Sensor Output Stream:
                  </div>
                  <div className="text-sm font-mono font-bold text-emerald-700 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    {current.telemetry}
                  </div>
                </div>

                <div className="mt-6 flex gap-2">
                  {hotspots.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveHotspot(i)}
                      className={`h-2 flex-1 rounded-full transition-all ${
                        activeHotspot === i ? 'bg-emerald-600' : 'bg-slate-200 hover:bg-slate-300'
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartToilet;
