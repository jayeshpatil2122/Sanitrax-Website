import React, { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

const AnimatedCounter = ({ value, label, subtitle, icon: Icon }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const numericMatch = value.match(/\d+/);
  const targetNumber = numericMatch ? parseInt(numericMatch[0], 10) : 0;
  const suffix = value.replace(/\d+/, '');

  useEffect(() => {
    if (isInView && targetNumber > 0) {
      let start = 0;
      const duration = 1500;
      const steps = 40;
      const increment = targetNumber / steps;
      const stepTime = duration / steps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= targetNumber) {
          setDisplayValue(targetNumber);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(start));
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, targetNumber]);

  return (
    <div ref={ref} className="glass-card p-6 text-center flex flex-col items-center justify-center relative overflow-hidden group">
      <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl group-hover:bg-emerald-500/10 transition-all" />
      {Icon && (
        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 mb-3 group-hover:scale-110 transition-transform">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <div className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-2 tracking-tight">
        <span className="text-gradient-emerald">
          {targetNumber > 0 ? displayValue : value}
          {targetNumber > 0 ? suffix : ''}
        </span>
      </div>
      <div className="text-lg font-bold text-slate-800 mb-1">{label}</div>
      {subtitle && <div className="text-xs text-slate-500 max-w-xs">{subtitle}</div>}
    </div>
  );
};

export default AnimatedCounter;
