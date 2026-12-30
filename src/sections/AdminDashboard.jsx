import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { ShieldAlert, MapPin, BarChart3, Filter } from 'lucide-react';

const AdminDashboard = () => {
  return (
    <section id="admin-dashboard" className="section-padding bg-[#fafaf9] relative overflow-hidden">
      <div className="container relative z-10">
        <SectionHeading
          tag="Municipal Command Center"
          title="Complete City-Wide Sanitation Oversight"
          subtitle="A preview of the Sanitrax Executive Admin Dashboard — delivering real-time telemetry, automated complaint management, worker rosters, and analytical decision support."
        />

        {/* Laptop / Screen Mockup Container - Light Theme Frame */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto mockup-frame p-4 md:p-6 bg-white border border-slate-200 relative shadow-2xl"
        >
          {/* Top Browser/Window Header */}
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="text-xs font-mono text-slate-500 ml-2">
                https://admin.sanitrax.gov.in/dashboard/city-overview
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /> DEMO MOCKUP ACTIVE
              </span>
            </div>
          </div>

          {/* Key Metrics Grid Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-6">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-[10px] text-slate-500 font-mono">TOTAL TOILETS</div>
              <div className="text-xl font-bold text-slate-900 font-mono">142</div>
              <div className="text-[9px] text-emerald-700 font-semibold">100% Mapped</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-[10px] text-slate-500 font-mono">ACTIVE TOILETS</div>
              <div className="text-xl font-bold text-emerald-600 font-mono">138</div>
              <div className="text-[9px] text-emerald-700 font-semibold">97.1% Operational</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-[10px] text-slate-500 font-mono">DAILY VISITS</div>
              <div className="text-xl font-bold text-teal-600 font-mono">1,420</div>
              <div className="text-[9px] text-teal-700 font-semibold">+12% vs avg</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-[10px] text-slate-500 font-mono">AVG WATER LEVEL</div>
              <div className="text-xl font-bold text-blue-600 font-mono">92%</div>
              <div className="text-[9px] text-blue-700 font-semibold">Normal Flow</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-[10px] text-slate-500 font-mono">HYGIENE INDEX</div>
              <div className="text-xl font-bold text-purple-600 font-mono">98.4%</div>
              <div className="text-[9px] text-purple-700 font-semibold">Grade A+</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-[10px] text-slate-500 font-mono">PENDING TICKETS</div>
              <div className="text-xl font-bold text-amber-600 font-mono">2</div>
              <div className="text-[9px] text-amber-700 font-semibold">Worker En Route</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-[10px] text-slate-500 font-mono">ACTIVE ALERTS</div>
              <div className="text-xl font-bold text-rose-600 font-mono">1</div>
              <div className="text-[9px] text-rose-700 font-semibold">Dustbin 85% Full</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-[10px] text-slate-500 font-mono">WORKERS ON DUTY</div>
              <div className="text-xl font-bold text-emerald-600 font-mono">18</div>
              <div className="text-[9px] text-emerald-700 font-semibold">3 Shift Active</div>
            </div>
          </div>

          {/* Main Dashboard Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Main Chart & Map Preview */}
            <div className="lg:col-span-8 space-y-6">
              {/* Simulated Map / Node Overview */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 relative overflow-hidden min-h-[260px] flex flex-col justify-between">
                <div className="flex items-center justify-between z-10">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-900">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    <span>SMART SANITATION GIS MAP (CENTRAL ZONE)</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-[10px] font-mono text-emerald-700 bg-emerald-100 px-2 py-1 rounded border border-emerald-300">
                      138 Green / 2 Amber / 2 Red
                    </span>
                  </div>
                </div>

                {/* Simulated GIS map pins */}
                <div className="relative h-44 bg-white rounded-lg my-2 border border-slate-200 flex items-center justify-around p-4 overflow-hidden shadow-inner">
                  <div className="absolute inset-0 bg-grid-pattern-light opacity-50" />

                  <div className="relative group cursor-pointer">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 border-2 border-emerald-600 flex items-center justify-center text-emerald-700 text-xs font-bold font-mono animate-pulse">
                      T-01
                    </div>
                    <div className="text-[9px] font-mono text-slate-700 mt-1 font-bold">Railway Station (98%)</div>
                  </div>

                  <div className="relative group cursor-pointer">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 border-2 border-emerald-600 flex items-center justify-center text-emerald-700 text-xs font-bold font-mono">
                      T-04
                    </div>
                    <div className="text-[9px] font-mono text-slate-700 mt-1 font-bold">Central Bus Stand (95%)</div>
                  </div>

                  <div className="relative group cursor-pointer">
                    <div className="w-7 h-7 rounded-full bg-amber-100 border-2 border-amber-600 flex items-center justify-center text-amber-700 text-xs font-bold font-mono animate-bounce">
                      T-12
                    </div>
                    <div className="text-[9px] font-mono text-amber-700 mt-1 font-bold">Main Market (Water Low)</div>
                  </div>

                  <div className="relative group cursor-pointer">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 border-2 border-emerald-600 flex items-center justify-center text-emerald-700 text-xs font-bold font-mono">
                      T-19
                    </div>
                    <div className="text-[9px] font-mono text-slate-700 mt-1 font-bold">Public Park (99%)</div>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                  <span>GPS Precision: &lt; 2 Meters</span>
                  <span>Auto-Refresh: Every 5s</span>
                </div>
              </div>

              {/* Simulated Footfall & Hygiene Bar Chart */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-900">
                    <BarChart3 className="w-4 h-4 text-emerald-600" />
                    <span>HOURLY FOOTFALL & HYGIENE INDEX TRENDS</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">Today (06:00 - 18:00)</span>
                </div>

                {/* Simulated bar chart visual */}
                <div className="h-28 flex items-end gap-2 pt-4 border-b border-slate-200 pb-2">
                  {[30, 45, 60, 85, 95, 70, 50, 65, 90, 100, 80, 40].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                      <div
                        style={{ height: `${h}%` }}
                        className="w-full bg-gradient-to-t from-emerald-600 to-teal-500 rounded-t group-hover:from-teal-600 group-hover:to-emerald-400 transition-colors"
                      />
                      <span className="text-[8px] font-mono text-slate-500">{(6 + i).toString().padStart(2, '0')}:00</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side Live Alert Feed & Worker Activity Stream */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-rose-700">
                    <ShieldAlert className="w-4 h-4" />
                    <span>LIVE SENSOR ALERTS</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">REALTIME</span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg">
                    <div className="flex items-center justify-between font-bold text-rose-800 mb-1">
                      <span>T-12 (Main Market)</span>
                      <span className="font-mono text-[10px]">14:22:04</span>
                    </div>
                    <p className="text-slate-700 text-[11px]">Water Tank capacity below 18%. Dispatching tanker alert.</p>
                  </div>

                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <div className="flex items-center justify-between font-bold text-amber-800 mb-1">
                      <span>T-08 (Bus Terminal)</span>
                      <span className="font-mono text-[10px]">13:45:10</span>
                    </div>
                    <p className="text-slate-700 text-[11px]">Waste bin 85% capacity. Worker Suresh assigned.</p>
                  </div>

                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <div className="flex items-center justify-between font-bold text-emerald-800 mb-1">
                      <span>T-01 (Station Road)</span>
                      <span className="font-mono text-[10px]">12:10:00</span>
                    </div>
                    <p className="text-slate-700 text-[11px]">Scheduled mist sanitization cycle completed cleanly.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AdminDashboard;
