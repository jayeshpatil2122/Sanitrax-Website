import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Activity, BellRing, MessageSquareWarning, Wrench, BarChart2, Lightbulb, Stethoscope, History, X, ArrowRight } from 'lucide-react';

const Platform = () => {
  const [selectedFeature, setSelectedFeature] = useState(null);

  const features = [
    {
      id: 'live-monitoring',
      icon: Activity,
      title: 'Live Monitoring',
      short: 'Monitor toilet usage, cleanliness, water levels, dustbin levels and environmental conditions.',
      full: 'Real-time telemetry streams data from deployed hardware sensors every 5 seconds. Displays live occupancy status, tank capacity percentages, odor index parts-per-million, and waste receptacle fill levels on a centralized GIS map.',
      tag: 'Hardware Telemetry',
    },
    {
      id: 'smart-alerts',
      icon: BellRing,
      title: 'Smart Alerts',
      short: 'Identify low water, high usage, poor cleanliness, sensor failures and maintenance requirements.',
      full: 'Automated notification engine immediately triggers SMS, WhatsApp, and app push alerts to sanitation contractors whenever tank water falls below 20%, gas threshold exceeds safe limits, or continuous footfall spikes.',
      tag: 'Automated Triggers',
    },
    {
      id: 'citizen-complaints',
      icon: MessageSquareWarning,
      title: 'Citizen Complaints',
      short: 'Citizens can report sanitation issues with location and supporting images.',
      full: 'QR code stickers affixed at every toilet entrance allow citizens to scan without downloading an app. Citizens can submit geotagged complaint tickets with photos, categorizing issues into water, cleanliness, or structural damage.',
      tag: 'Public Participation',
    },
    {
      id: 'worker-operations',
      icon: Wrench,
      title: 'Worker Operations',
      short: 'Assign, accept, resolve and verify maintenance tasks.',
      full: 'Streamlined field management app for cleaning personnel. Automatically dispatches tickets based on proximity and duty shifts. Enforces mandatory before/after photo submission and geotagged timestamp verification.',
      tag: 'Field Operations',
    },
    {
      id: 'analytics',
      icon: BarChart2,
      title: 'Analytics & Reporting',
      short: 'Understand usage, complaints, maintenance activity and toilet performance.',
      full: 'Generates automated weekly and monthly municipal performance reports. Visualizes peak usage hours, contractor SLA response times, water consumption trends, and recurring maintenance bottlenecks across wards.',
      tag: 'BI & Governance',
    },
    {
      id: 'toilet-intelligence',
      icon: Lightbulb,
      title: 'Toilet Intelligence',
      short: 'Turn sensor data into actionable operational information.',
      full: 'Converts raw sensor signals into a unified Hygiene Index score from 0-100. Uses predictive algorithms to schedule preventive maintenance before odors accumulate or water runs completely dry.',
      tag: 'AI Analytics',
    },
    {
      id: 'sensor-health',
      icon: Stethoscope,
      title: 'Sensor Health Diagnostics',
      short: 'Detect abnormal or missing sensor data and identify potential sensor failures.',
      full: 'Continuous heartbeat monitoring of ESP32 microcontrollers, PIR motion sensors, and MQ-135 gas modules. Detects hardware tampering, battery drops, or connectivity outages instantly.',
      tag: 'Hardware Security',
    },
    {
      id: 'maintenance-tracking',
      icon: History,
      title: 'Maintenance Lifecycle Tracking',
      short: 'Track the complete lifecycle of sanitation issues.',
      full: 'Complete audit trail for every ticket: Ticket Created -> Alert Sent -> Worker Accepted -> On-Site Inspection -> Cleaning Performed -> Officer Verified -> Ticket Closed with full timestamp history.',
      tag: 'Audit Trail',
    },
  ];

  return (
    <section id="platform" className="section-padding bg-[#fafaf9] relative">
      <div className="container relative z-10">
        <SectionHeading
          tag="Full Platform Capabilities"
          title="Everything your sanitation team needs. In one platform."
          subtitle="Sanitrax unifies sensor monitoring, field workflows, citizen reporting, and executive analytics into a seamless GovTech suite."
        />

        {/* Feature Grid */}
        <div className="feature-grid">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card p-6 flex flex-col justify-between group cursor-pointer border-slate-200 hover:border-emerald-500/50"
                onClick={() => setSelectedFeature(item)}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{item.short}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-emerald-600 group-hover:translate-x-1 transition-transform">
                  <span>View Technical Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Feature Expand Modal */}
      <AnimatePresence>
        {selectedFeature && (
          <div className="fixed inset-0 z-[250] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFeature(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-2xl z-10 text-slate-900"
            >
              <button
                onClick={() => setSelectedFeature(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-2 rounded-lg bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mb-4 font-bold shadow-md shadow-emerald-500/20">
                {React.createElement(selectedFeature.icon, { className: 'w-7 h-7' })}
              </div>

              <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 mb-3 inline-block">
                {selectedFeature.tag}
              </span>

              <h3 className="text-2xl font-bold text-slate-900 mb-3">{selectedFeature.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">{selectedFeature.full}</p>

              <button
                onClick={() => setSelectedFeature(null)}
                className="btn-secondary w-full justify-center"
              >
                Close Technical Overview
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Platform;
