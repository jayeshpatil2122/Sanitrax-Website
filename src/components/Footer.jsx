import React from 'react';
import { Activity, ShieldCheck, Heart, Code, Globe, Share2 } from 'lucide-react';

const Footer = ({ onRequestDemo }) => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200/80 pt-16 pb-12 relative overflow-hidden text-slate-600 text-sm">
      {/* Soft ambient background */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-emerald-500/5 blur-3xl pointer-events-none" />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md shadow-emerald-500/20">
                <Activity className="w-5 h-5 text-white stroke-[2.5]" />
              </div>
              <span className="text-xl font-black text-slate-900 tracking-wider">SANITRAX</span>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed max-w-sm">
              Smart sanitation infrastructure for smarter cities. Connecting IoT sensors, AI analytics, municipal authorities, cleaning teams, and citizens in one unified platform.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-emerald-600 hover:border-emerald-500/40 shadow-sm transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-emerald-600 hover:border-emerald-500/40 shadow-sm transition-colors">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-emerald-600 hover:border-emerald-500/40 shadow-sm transition-colors">
                <Code className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-slate-900 font-bold text-base mb-4 tracking-wide">Platform</h4>
            <ul className="space-y-2.5">
              <li><a href="#platform" className="hover:text-emerald-600 transition-colors">Live Monitoring</a></li>
              <li><a href="#platform" className="hover:text-emerald-600 transition-colors">Smart Alerts</a></li>
              <li><a href="#platform" className="hover:text-emerald-600 transition-colors">Analytics</a></li>
              <li><a href="#platform" className="hover:text-emerald-600 transition-colors">Citizen Complaints</a></li>
              <li><a href="#platform" className="hover:text-emerald-600 transition-colors">Worker Operations</a></li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-slate-900 font-bold text-base mb-4 tracking-wide">Solutions</h4>
            <ul className="space-y-2.5">
              <li><a href="#solutions" className="hover:text-emerald-600 transition-colors">Municipalities</a></li>
              <li><a href="#solutions" className="hover:text-emerald-600 transition-colors">Citizens</a></li>
              <li><a href="#solutions" className="hover:text-emerald-600 transition-colors">Workers</a></li>
              <li><a href="#solutions" className="hover:text-emerald-600 transition-colors">Administrators</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-slate-900 font-bold text-base mb-4 tracking-wide">Company</h4>
            <ul className="space-y-2.5">
              <li><a href="#about" className="hover:text-emerald-600 transition-colors">About Sanitrax</a></li>
              <li><a href="#technology" className="hover:text-emerald-600 transition-colors">Technology Architecture</a></li>
              <li><a href="#impact" className="hover:text-emerald-600 transition-colors">Impact & Metrics</a></li>
              <li><a href="#achievements" className="hover:text-emerald-600 transition-colors">Achievements & Awards</a></li>
              <li><button onClick={onRequestDemo} className="text-emerald-600 hover:underline font-semibold">Request a Demo</button></li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Sanitrax Technologies. All rights reserved. Eureka! IIT Bombay E-Cell Winner.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-800 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-800 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-800 transition-colors">Security Overview</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
