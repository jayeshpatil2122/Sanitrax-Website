import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Cpu, Radio, Server, Database, Brain, Monitor, ShieldCheck, Zap } from 'lucide-react';

const Technology = () => {
  const [selectedLayer, setSelectedLayer] = useState(0);

  const techLayers = [
    {
      id: 'sensors',
      title: '01. Hardware Sensing Layer',
      icon: Cpu,
      tech: ['HC-SR501 PIR', 'MQ-135 Gas', 'Water Level', 'HC-SR04 Ultrasonic', 'ESP32 MCU'],
      description: 'Physical sensor array installed within public toilet facilities. Measures human motion occupancy, ammonia/air quality, water tank depth, and waste receptacle capacity.',
    },
    {
      id: 'iot',
      title: '02. Connectivity & IoT Layer',
      icon: Radio,
      tech: ['Wi-Fi 802.11 b/g/n', 'GSM / Cellular', 'MQTT Protocol', 'SSL Encryption'],
      description: 'ESP32 microcontrollers package sensor analog/digital inputs into encrypted payload packets and transmit over Wi-Fi/GSM to cloud endpoints.',
    },
    {
      id: 'ingestion',
      title: '03. Data Ingestion & Gateway',
      icon: Server,
      tech: ['Blynk Data Layer', 'Node.js Middleware', 'REST API', 'WebSocket Feeds'],
      description: 'Ingests real-time telemetry streams from hundreds of deployed ESP32 nodes simultaneously, sanitizing raw numbers into structured metrics.',
    },
    {
      id: 'storage',
      title: '04. Backend & Database',
      icon: Database,
      tech: ['MongoDB / PostgreSQL', 'Redis Cache', 'Express API', 'Audit Logs'],
      description: 'Persistent storage layer indexing historical telemetry data, maintenance logs, citizen complaint photos, worker duty rosters, and user role authorizations.',
    },
    {
      id: 'ai',
      title: '05. AI & Analytics Engine',
      icon: Brain,
      tech: ['Hygiene Index Algorithm', 'Predictive Maintenance', 'Odor Spikes Detection', 'SLA Analytics'],
      description: 'Machine learning algorithms process continuous telemetry trends to calculate dynamic toilet hygiene scores and forecast maintenance needs before failures happen.',
    },
    {
      id: 'frontend',
      title: '06. React Command Dashboard',
      icon: Monitor,
      tech: ['React.js', 'Vite', 'Lucide UI', 'Tailwind / Glassmorphic UI', 'Mapbox / Leaflet GIS'],
      description: 'High-performance interactive web dashboard presenting live GIS maps, real-time metric gauges, active complaint triage, and worker dispatch tools.',
    },
  ];

  return (
    <section id="technology" className="section-padding bg-white relative overflow-hidden">
      <div className="container relative z-10">
        <SectionHeading
          tag="Hardware & Software Stack"
          title="From physical infrastructure to real-time intelligence."
          subtitle="Explore the multi-layered engineering stack powering Sanitrax — from embedded microcontrollers and IoT sensors to cloud analytics and React dashboards."
        />

        {/* Animated Architecture Diagram Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Flow List */}
          <div className="lg:col-span-6 space-y-3">
            {techLayers.map((layer, index) => {
              const Icon = layer.icon;
              const isSelected = selectedLayer === index;
              return (
                <div key={layer.id} className="relative">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    onClick={() => setSelectedLayer(index)}
                    className={`p-4 rounded-xl cursor-pointer transition-all duration-300 flex items-center justify-between border ${
                      isSelected
                        ? 'bg-white border-emerald-500 shadow-lg translate-x-2'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-emerald-700'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{layer.title}</h4>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {layer.tech.slice(0, 3).map((t) => (
                            <span key={t} className="text-[10px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600 border border-slate-200">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="w-3 h-3 rounded-full bg-emerald-100 border border-emerald-500 flex items-center justify-center">
                      {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />}
                    </div>
                  </motion.div>
                  {index < techLayers.length - 1 && (
                    <div className="w-0.5 h-3 bg-emerald-200 mx-auto my-0.5" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Layer Tech Spec Panel */}
          <div className="lg:col-span-6">
            <motion.div
              key={selectedLayer}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="glass-card-static p-8 border border-slate-200 relative overflow-hidden bg-slate-50/70"
            >
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center font-bold">
                  {React.createElement(techLayers[selectedLayer].icon, { className: 'w-6 h-6' })}
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-widest">
                    SYSTEM LAYER 0{selectedLayer + 1}
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900">{techLayers[selectedLayer].title}</h3>
                </div>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {techLayers[selectedLayer].description}
              </p>

              <div className="space-y-3">
                <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                  Included Technologies & Hardware Modules:
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {techLayers[selectedLayer].tech.map((item) => (
                    <div key={item} className="p-2.5 rounded-lg bg-white border border-slate-200 flex items-center gap-2 text-xs text-slate-800 font-mono shadow-sm">
                      <Zap className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-mono text-emerald-700">
                <span className="flex items-center gap-1.5 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> End-to-End Encryption
                </span>
                <span className="text-slate-500">Latency: &lt; 250ms</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;
