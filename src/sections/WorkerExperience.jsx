import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { Wrench, Bell, CheckSquare, Navigation, Eye, CheckCircle2, Camera, ArrowRight } from 'lucide-react';

const WorkerExperience = () => {
  const [activeWorkerStep, setActiveWorkerStep] = useState(0);

  const workerSteps = [
    { step: '01', title: 'Complaint Assigned', icon: Bell, desc: 'Automated dispatch routes task based on worker duty zone and proximity.' },
    { step: '02', title: 'Instant Notification', icon: Bell, desc: 'Mobile app vibrates with audio alert and task priority details.' },
    { step: '03', title: 'Accept Task', icon: CheckSquare, desc: 'Worker taps to accept, locking SLA response timer.' },
    { step: '04', title: 'Navigate to Facility', icon: Navigation, desc: 'Turn-by-turn map directs worker to the target public toilet.' },
    { step: '05', title: 'Inspect & Diagnose', icon: Eye, desc: 'Worker inspects physical telemetry alerts (e.g. low water or bin overflow).' },
    { step: '06', title: 'Resolve Issue', icon: Wrench, desc: 'Worker performs cleaning, refilling, or maintenance action.' },
    { step: '07', title: 'Upload Evidence', icon: Camera, desc: 'Mandatory geotagged before & after photo upload.' },
    { step: '08', title: 'Complete & Logged', icon: CheckCircle2, desc: 'Ticket auto-closed; worker receives credit towards performance bonus.' },
  ];

  const current = workerSteps[activeWorkerStep];

  return (
    <section id="worker-experience" className="section-padding bg-[#fafaf9] relative">
      <div className="container relative z-10">
        <SectionHeading
          tag="Field Force Empowerment"
          title="Sanitation Worker Field App & Workflow"
          subtitle="Dignifying field staff with clear tasks, automated scheduling, turn-by-turn navigation, and transparent proof-of-work credit."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Side: Mobile App Screen Preview - Light */}
          <div className="lg:col-span-6 flex justify-center order-2 lg:order-1">
            <div className="phone-mockup flex flex-col justify-between p-6 text-slate-900 relative border-emerald-300 bg-white">
              <div className="phone-notch" />

              {/* Header */}
              <div className="pt-6 flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-teal-600 text-white font-bold flex items-center justify-center text-xs">
                    W
                  </div>
                  <span className="text-xs font-bold tracking-wider">Sanitrax Field Crew</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">
                  ON DUTY
                </span>
              </div>

              {/* Dynamic Content */}
              <div className="my-auto space-y-4 text-center">
                <div className="w-16 h-16 rounded-2xl bg-teal-50 border border-teal-200 text-teal-600 flex items-center justify-center mx-auto mb-2 animate-float">
                  {React.createElement(current.icon, { className: 'w-8 h-8' })}
                </div>

                <span className="text-[10px] font-mono text-teal-700 uppercase tracking-widest bg-teal-50 px-3 py-1 rounded-full border border-teal-200 font-bold">
                  WORKER STEP {current.step}
                </span>

                <h3 className="text-xl font-black text-slate-900">{current.title}</h3>
                <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">{current.desc}</p>
                <div className="text-xs text-emerald-700 font-mono font-bold">SLA Timer: 14 mins remaining</div>
              </div>

              {/* Footer Button */}
              <div className="pt-4 border-t border-slate-100">
                <button className="w-full btn-primary bg-gradient-to-r from-emerald-600 to-teal-600 text-white justify-center text-xs py-2.5 font-bold">
                  <span>Confirm Task Step {current.step}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Side: Step Timeline Selector */}
          <div className="lg:col-span-6 space-y-2.5 order-1 lg:order-2">
            {workerSteps.map((s, idx) => {
              const Icon = s.icon;
              const isSelected = activeWorkerStep === idx;
              return (
                <div
                  key={s.step}
                  onClick={() => setActiveWorkerStep(idx)}
                  className={`p-3.5 rounded-xl cursor-pointer transition-all duration-300 flex items-center justify-between border ${
                    isSelected
                      ? 'bg-white border-emerald-500 shadow-md translate-x-2'
                      : 'bg-white/60 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {s.step}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">{s.title}</h4>
                  </div>
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-emerald-600' : 'text-slate-400'}`} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkerExperience;
