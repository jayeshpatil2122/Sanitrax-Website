import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DemoModal from '../components/DemoModal';

import Hero from '../sections/Hero';
import Problem from '../sections/Problem';
import Solution from '../sections/Solution';
import Stats from '../sections/Stats';
import Stakeholders from '../sections/Stakeholders';
import Platform from '../sections/Platform';
import Technology from '../sections/Technology';
import SmartToilet from '../sections/SmartToilet';
import HowItWorks from '../sections/HowItWorks';
import AdminDashboard from '../sections/AdminDashboard';
import CitizenExperience from '../sections/CitizenExperience';
import WorkerExperience from '../sections/WorkerExperience';
import WhySanitrax from '../sections/WhySanitrax';
import Impact from '../sections/Impact';
import Achievements from '../sections/Achievements';
import Vision from '../sections/Vision';
import FAQ from '../sections/FAQ';
import Contact from '../sections/Contact';

const Home = () => {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const handleOpenDemoModal = () => {
    setDemoModalOpen(true);
  };

  const handleCloseDemoModal = () => {
    setDemoModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#fafaf9] text-slate-900 selection:bg-emerald-500/20 selection:text-slate-900">
      {/* Sticky Navigation */}
      <Navbar onRequestDemo={handleOpenDemoModal} />

      {/* Main Content Sections */}
      <main>
        <Hero onRequestDemo={handleOpenDemoModal} />
        <Problem />
        <Solution />
        <Stats />
        <Stakeholders />
        <Platform />
        <Technology />
        <SmartToilet />
        <HowItWorks />
        <AdminDashboard />
        <CitizenExperience />
        <WorkerExperience />
        <WhySanitrax />
        <Impact />
        <Achievements />
        <Vision onRequestDemo={handleOpenDemoModal} />
        <FAQ onRequestDemo={handleOpenDemoModal} />
        <Contact onRequestDemo={handleOpenDemoModal} />
      </main>

      {/* Multi-Column Light Footer */}
      <Footer onRequestDemo={handleOpenDemoModal} />

      {/* Request a Demo Modal */}
      <DemoModal isOpen={demoModalOpen} onClose={handleCloseDemoModal} />
    </div>
  );
};

export default Home;
