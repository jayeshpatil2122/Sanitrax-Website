import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { ChevronDown } from 'lucide-react';

const FAQ = ({ onRequestDemo }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'What is Sanitrax?',
      a: 'Sanitrax is an intelligent public sanitation management platform that leverages hardware IoT sensors, real-time cloud data pipelines, field worker mobile apps, and citizen feedback portals to make public toilet infrastructure clean, monitored, and accountable.',
    },
    {
      q: 'How does Sanitrax monitor public toilets?',
      a: 'Sanitrax retrofits public toilets with multi-sensor IoT modules. Sensors continuously measure human footfall, water reservoir capacity, waste container fill levels, and airborne odor levels (ammonia/benzene gas). Data is processed by an ESP32 microcontroller and sent to the cloud every few seconds.',
    },
    {
      q: 'Which sensors are used?',
      a: 'Sanitrax incorporates HC-SR501 PIR motion sensors for occupancy detection, MQ-135 gas sensors for air quality/ammonia levels, continuous float/conductivity sensors for overhead water tanks, and HC-SR04 ultrasonic sensors for sanitary waste receptacle monitoring.',
    },
    {
      q: 'Who can use Sanitrax?',
      a: 'Sanitrax serves four main stakeholder groups: Municipalities/Smart City Corporations (for city oversight), Sanitation Field Workers (for task dispatch & proof-of-work), Citizens (to find clean toilets & log complaints), and System Administrators (for system configuration & telemetry control).',
    },
    {
      q: 'How do citizens report issues?',
      a: 'Citizens simply scan a unique QR code posted at the entrance of any Sanitrax-enabled toilet unit using their smartphone camera. This opens a lightweight web portal where they can attach geotagged photo evidence and select the issue category without downloading any heavy application.',
    },
    {
      q: 'How does the worker system work?',
      a: 'When sensor telemetry or citizen complaints detect an anomaly (e.g. low water or poor cleanliness score), an automated ticket is generated and routed to the nearest on-duty sanitation worker via push notification. Workers navigate to the site, complete the cleaning task, and upload mandatory before/after photo verification.',
    },
    {
      q: 'How does Sanitrax help municipalities?',
      a: 'Sanitrax replaces blind manual inspections with 24/7 GIS telemetry mapping, contractor SLA compliance audits, water resource tracking, and objective sanitation performance metrics (Hygiene Index scores).',
    },
    {
      q: 'Can Sanitrax scale across cities?',
      a: 'Yes! Sanitrax is built on a high-concurrency cloud architecture capable of ingesting data streams from a single pilot facility up to thousands of public toilets across large municipal corporations.',
    },
  ];

  return (
    <section id="faq" className="section-padding bg-white relative">
      <div className="container relative z-10 max-w-4xl mx-auto">
        <SectionHeading
          tag="Got Questions?"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about Sanitrax hardware, software telemetry, and municipal deployments."
        />

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.q}
                className={`faq-item ${isOpen ? 'open' : ''}`}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                <div className="faq-header text-slate-900 flex items-center justify-between">
                  <span className="flex items-center gap-3 font-bold text-base md:text-lg">
                    <span className="text-xs font-mono font-bold text-emerald-600">0{index + 1}</span>
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-emerald-600 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="faq-content text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-3">
                        {faq.a}
                        {index === 7 && (
                          <div className="mt-4">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onRequestDemo();
                              }}
                              className="btn-primary text-xs py-2 px-4"
                            >
                              Request Demo Now
                            </button>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
