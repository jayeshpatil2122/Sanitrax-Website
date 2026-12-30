import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Building2, UserCheck, HardHat, ShieldAlert, CheckCircle } from 'lucide-react';

const Stakeholders = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      id: 'municipalities',
      number: '01',
      title: 'Municipalities',
      role: 'Urban Governance & Oversight',
      icon: Building2,
      description: 'Empowers municipal authorities and Smart City teams with city-wide visibility, objective sanitation metrics, and data-driven resource allocation.',
      features: [
        'Live monitoring across city zones',
        'Facility performance overview & rankings',
        'Automated contractor maintenance tracking',
        'In-depth sanitation analytics & footfall reports',
        'Critical asset alerts (low water / high odor)',
        'Water & electricity resource monitoring',
        'City-wide operational visibility',
      ],
      mockupData: {
        badge: 'MUNICIPAL OVERVIEW',
        metric1: '142 Active Units',
        metric2: '98.2% Hygiene Score',
        metric3: '< 18 Min SLA Response',
      },
    },
    {
      id: 'citizens',
      number: '02',
      title: 'Citizens',
      role: 'Public Convenience & Feedback',
      icon: UserCheck,
      description: 'Provides citizens with a transparent, easy-to-use mobile portal to locate clean public toilets, inspect real-time hygiene indexes, and log complaints directly.',
      features: [
        'Find nearest public toilets with live status',
        'Real-time cleanliness & water availability index',
        'GPS turn-by-turn navigation',
        'Instant complaint submission with photos',
        'Live complaint status tracking',
        'Multilingual interface (Hindi, English, regional)',
        'User rating & cleanliness feedback',
      ],
      mockupData: {
        badge: 'CITIZEN PORTAL',
        metric1: '4.8 ★ User Rating',
        metric2: 'Live GPS Route Active',
        metric3: 'Direct Photo Complaint Logged',
      },
    },
    {
      id: 'workers',
      number: '03',
      title: 'Workers',
      role: 'Field Operations & Maintenance',
      icon: HardHat,
      description: 'Empowers cleaning crews with targeted task notifications, prioritized routes, and photo proof-of-work uploads for transparent, fair verification.',
      features: [
        'Instant task notifications & complaint dispatch',
        'Priority-based task queue (Urgent / Normal)',
        'Turn-by-turn navigation to target toilet unit',
        'Before & after photo evidence upload',
        'Streamlined task resolution workflow',
        'Real-time push notifications',
        'Complete personal task history & rewards',
      ],
      mockupData: {
        badge: 'FIELD WORKER APP',
        metric1: '12 Tasks Completed Today',
        metric2: 'Verified Photo Evidence',
        metric3: '99.4% SLA Compliance',
      },
    },
    {
      id: 'administrators',
      number: '04',
      title: 'Administrators',
      role: 'System Management & Control',
      icon: ShieldAlert,
      description: 'Gives platform administrators full control over sensor telemetry, user access roles, contractor agreements, and hardware health diagnostics.',
      features: [
        'Complete command dashboard & system control',
        'Multi-role user management (Admin, Officer, Worker)',
        'Toilet unit creation & geolocation mapping',
        'Worker & contractor assignment rules',
        'Complaint triage & dispute resolution',
        'IoT sensor health & anomaly monitoring',
        'Cross-city comparative analytics',
        '24/7 System telemetry logs',
      ],
      mockupData: {
        badge: 'ADMIN COMMAND CENTER',
        metric1: '100% Telemetry Uptime',
        metric2: '0 Offline Sensors',
        metric3: 'Role-Based Access Enforced',
      },
    },
  ];

  const current = tabs[activeTab];

  return (
    <section id="stakeholders" className="section-padding bg-white relative">
      <div className="container relative z-10">
        <SectionHeading
          tag="Tailored Ecosystem"
          title="Built for everyone responsible for better sanitation."
          subtitle="Sanitrax aligns municipal officers, field workers, platform administrators, and citizens into one synchronized operational loop."
        />

        {/* Tab Buttons Horizontal */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {tabs.map((tab, idx) => {
            const Icon = tab.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(idx)}
                className={`tab-button ${isActive ? 'active' : ''}`}
              >
                <span className="text-xs font-mono font-bold text-emerald-600">{tab.number}</span>
                <Icon className="w-4 h-4" />
                <span>{tab.title}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="glass-card-static p-6 lg:p-10 border border-slate-200 shadow-xl relative overflow-hidden bg-slate-50/60"
          >
            {/* Ambient Background Gradient */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Text & Features */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="text-xs font-mono text-emerald-700 font-bold uppercase tracking-wider mb-1 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    {current.role}
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-extrabold text-slate-900">{current.title} Solution</h3>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed mt-2">{current.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {current.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-slate-700 bg-white p-2.5 rounded-xl border border-slate-200 shadow-sm">
                      <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Visual Feature Card Mockup */}
              <div className="lg:col-span-5">
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xl relative overflow-hidden group">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                    <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 font-bold">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      {current.mockupData.badge}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">LIVE PREVIEW</span>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <span className="text-xs text-slate-500">Primary Key Metric</span>
                      <span className="text-sm font-bold text-emerald-600">{current.mockupData.metric1}</span>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <span className="text-xs text-slate-500">Operational Telemetry</span>
                      <span className="text-sm font-bold text-teal-600">{current.mockupData.metric2}</span>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <span className="text-xs text-slate-500">Workflow Status</span>
                      <span className="text-sm font-bold text-purple-600">{current.mockupData.metric3}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                    <span className="text-xs text-slate-400 font-mono">
                      Sanitrax {current.title} Sub-System Active
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Stakeholders;
