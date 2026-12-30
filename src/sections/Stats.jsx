import React from 'react';
import AnimatedCounter from '../components/AnimatedCounter';
import { Activity, Cpu, Users, Layers } from 'lucide-react';

const Stats = () => {
  const statsData = [
    {
      value: '24/7',
      label: 'Real-Time Telemetry',
      subtitle: 'Continuous IoT sensor monitoring & alert dispatching',
      icon: Activity,
    },
    {
      value: '6+',
      label: 'Sensor Intelligence',
      subtitle: 'PIR, MQ-135, Ultrasonic, Water Level, & Environmental telemetry',
      icon: Cpu,
    },
    {
      value: '3',
      label: 'Connected Ecosystems',
      subtitle: 'Municipal Officers + Sanitation Workers + City Citizens',
      icon: Users,
    },
    {
      value: '1',
      label: 'Unified Platform',
      subtitle: 'Unified cloud architecture for smart sanitation management',
      icon: Layers,
    },
  ];

  return (
    <section id="stats" className="py-14 bg-[#fafaf9] border-y border-slate-200/80 relative z-20">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat) => (
            <AnimatedCounter
              key={stat.label}
              value={stat.value}
              label={stat.label}
              subtitle={stat.subtitle}
              icon={stat.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
