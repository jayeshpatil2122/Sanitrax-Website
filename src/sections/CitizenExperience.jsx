import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { MapPin, CheckCircle2, Navigation, Clock, Camera, Star, ArrowRight } from 'lucide-react';

const CitizenExperience = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const citizenSteps = [
    {
      step: '01',
      title: 'Find Toilet',
      icon: MapPin,
      screenTitle: 'Nearby Facilities',
      subtitle: 'Locate nearby public toilets on interactive GPS map with distance and wheelchair accessibility tags.',
      mockupContent: {
        badge: 'LIVE MAP ROUTE',
        headline: 'Public Toilet - Sector 17',
        status: 'Open • 250m away',
        rating: '4.8 ★ (120 reviews)',
      },
    },
    {
      step: '02',
      title: 'Check Status',
      icon: CheckCircle2,
      screenTitle: 'Hygiene Telemetry Index',
      subtitle: 'Verify live water levels, cleanliness scores, and queue length before walking over.',
      mockupContent: {
        badge: 'TELEMETRY STATUS',
        headline: 'Cleanliness: 98% (Optimal)',
        status: 'Water Level: 95% • Air: Fresh',
        rating: 'Last Cleaned: 12 mins ago',
      },
    },
    {
      step: '03',
      title: 'Navigate',
      icon: Navigation,
      screenTitle: 'Turn-By-Turn Navigation',
      subtitle: 'Get voice and visual navigation leading directly to the facility entrance.',
      mockupContent: {
        badge: 'ACTIVE ROUTE',
        headline: 'Walking Direction Active',
        status: '2 Mins Walk (180 meters)',
        rating: 'Turn Right at City Plaza',
      },
    },
    {
      step: '04',
      title: 'Use Facility',
      icon: Star,
      screenTitle: 'Touchless Access',
      subtitle: 'Enjoy well-monitored, sanitized, dry, and smell-free public toilets.',
      mockupContent: {
        badge: 'FACILITY IN USE',
        headline: 'Smart Flush Active',
        status: 'Automatic Sanitization Ready',
        rating: 'Sanitized Facilities',
      },
    },
    {
      step: '05',
      title: 'Report Issue',
      icon: Camera,
      screenTitle: 'QR Instant Complaint',
      subtitle: 'Scan entrance QR code to report low water or cleanliness issues with one click and photo attachment.',
      mockupContent: {
        badge: 'QR SCANNER',
        headline: 'Report Issue Form',
        status: 'Photo Uploaded • GPS Attached',
        rating: 'Category: Low Water',
      },
    },
    {
      step: '06',
      title: 'Track Complaint',
      icon: Clock,
      screenTitle: 'Live Ticket Tracking',
      subtitle: 'Track cleaning progress in real-time as a worker accepts the ticket and uploads proof of resolution.',
      mockupContent: {
        badge: 'TICKET #8492 ACTIVE',
        headline: 'Worker Assigned: Rajesh K.',
        status: 'Status: Maintenance In Progress',
        rating: 'Est. Resolution: 8 Mins',
      },
    },
  ];

  const current = citizenSteps[activeStepIndex];

  return (
    <section id="citizen-experience" className="section-padding bg-white relative">
      <div className="container relative z-10">
        <SectionHeading
          tag="Citizen-Centric Portal"
          title="Empowering Citizens with Transparent Public Sanitation"
          subtitle="Sanitrax gives city residents and tourists effortless access to clean, reliable public restrooms and transparent issue tracking."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Side: Step Process Navigation Cards */}
          <div className="lg:col-span-6 space-y-3">
            {citizenSteps.map((s, idx) => {
              const Icon = s.icon;
              const isSelected = activeStepIndex === idx;
              return (
                <motion.div
                  key={s.step}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`p-4 rounded-xl cursor-pointer transition-all duration-300 flex items-center justify-between border ${
                    isSelected
                      ? 'bg-slate-50 border-emerald-500 shadow-md translate-x-2'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                      {s.step}
                    </span>
                    <div>
                      <h4 className="text-base font-bold text-slate-900">{s.title}</h4>
                      <p className="text-xs text-slate-600">{s.subtitle}</p>
                    </div>
                  </div>
                  <Icon className={`w-5 h-5 shrink-0 ${isSelected ? 'text-emerald-600' : 'text-slate-400'}`} />
                </motion.div>
              );
            })}
          </div>

          {/* Right Side: Interactive Mobile Phone App Screen Mockup - Light */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="phone-mockup flex flex-col justify-between p-6 text-slate-900 relative bg-white">
              <div className="phone-notch" />

              {/* Mobile App Header */}
              <div className="pt-6 flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-bold flex items-center justify-center text-xs">
                    S
                  </div>
                  <span className="text-xs font-bold tracking-wider">Sanitrax Citizen</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">
                  GPS LOCK
                </span>
              </div>

              {/* Mobile Screen Dynamic Content */}
              <div className="my-auto space-y-4 text-center">
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-2 animate-float">
                  {React.createElement(current.icon, { className: 'w-8 h-8' })}
                </div>

                <span className="text-[10px] font-mono text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 font-bold">
                  {current.mockupContent.badge}
                </span>

                <h3 className="text-xl font-black text-slate-900">{current.screenTitle}</h3>
                <div className="text-sm font-bold text-emerald-700">{current.mockupContent.headline}</div>
                <div className="text-xs text-slate-600">{current.mockupContent.status}</div>
                <div className="text-xs text-emerald-700 font-mono font-bold">{current.mockupContent.rating}</div>
              </div>

              {/* Mobile App Footer Action Button */}
              <div className="pt-4 border-t border-slate-100">
                <button className="w-full btn-primary justify-center text-xs py-2.5">
                  <span>Continue Step {current.step}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CitizenExperience;
