import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, Activity, Droplets, CheckCircle2, RefreshCw } from 'lucide-react';
import { HERO_VIDEOS } from '../config/media';
import BackgroundParticles from '../components/BackgroundParticles';

const Hero = ({ onRequestDemo }) => {
  const [heroStage, setHeroStage] = useState(1); // 1 = Problem, 2 = Solution
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [problemVideoError, setProblemVideoError] = useState(false);
  const [solutionVideoError, setSolutionVideoError] = useState(false);
  const [problemVideoReady, setProblemVideoReady] = useState(false);
  const [solutionVideoReady, setSolutionVideoReady] = useState(false);

  const problemVideoRef = useRef(null);
  const solutionVideoRef = useRef(null);

  // Programmatic Video Autoplay Assurance for Stage 1
  useEffect(() => {
    if (heroStage === 1 && problemVideoRef.current) {
      problemVideoRef.current.play().catch(() => {
        // Autoplay policy fallback handled silently
      });
    }
  }, [heroStage]);

  // Programmatic Video Autoplay Assurance for Stage 2
  useEffect(() => {
    if (heroStage === 2 && solutionVideoRef.current) {
      solutionVideoRef.current.play().catch(() => {
        // Autoplay policy fallback handled silently
      });
    }
  }, [heroStage]);

  // Handle Video Transition when clicking "See the Difference"
  const handleTransitionToSolution = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    setTimeout(() => {
      setHeroStage(2);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 500);
    }, 600);
  };

  const handleResetToProblem = () => {
    setHeroStage(1);
  };

  return (
    <section id="hero" className="relative min-h-screen min-h-[100dvh] flex items-center justify-start pt-28 pb-16 overflow-hidden bg-[#fafaf9] z-0">
      {/* Background Particles Canvas */}
      <BackgroundParticles />

      {/* Cinematic Video Background Container */}
      <div className="absolute inset-0 z-1 overflow-hidden pointer-events-none">
        {/* Stable Background Base Layer Behind Video */}
        <div className="absolute inset-0 bg-[#fafaf9] z-0" />

        {/* Fallback Ambient Background Graphic rendered ONLY if video errors */}
        {(problemVideoError || solutionVideoError) && (
          <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-white to-slate-100 z-0 opacity-70 pointer-events-none">
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-emerald-500/10 rounded-full blur-[140px] animate-glow-light" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px]" />
          </div>
        )}

        {/* Stage 1 Video - Problem */}
        <AnimatePresence>
          {heroStage === 1 && !problemVideoError && (
            <motion.video
              key="video-problem"
              ref={problemVideoRef}
              initial={{ opacity: 0, scale: 1 }}
              animate={{ opacity: problemVideoReady ? 1 : 0, scale: isTransitioning ? 1.06 : 1 }}
              exit={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.6 }}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onCanPlay={() => setProblemVideoReady(true)}
              onLoadedData={() => setProblemVideoReady(true)}
              onError={() => setProblemVideoError(true)}
              className="hero-video absolute inset-0 w-full h-full object-cover object-center opacity-100 filter-none z-1"
            >
              <source src={HERO_VIDEOS.problem} type="video/mp4" />
            </motion.video>
          )}
        </AnimatePresence>

        {/* Stage 2 Video - Solution */}
        <AnimatePresence>
          {heroStage === 2 && !solutionVideoError && (
            <motion.video
              key="video-solution"
              ref={solutionVideoRef}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: solutionVideoReady ? 1 : 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onCanPlay={() => setSolutionVideoReady(true)}
              onLoadedData={() => setSolutionVideoReady(true)}
              onError={() => setSolutionVideoError(true)}
              className="hero-video absolute inset-0 w-full h-full object-cover object-center opacity-100 filter-none z-1"
            >
              <source src={HERO_VIDEOS.solution} type="video/mp4" />
            </motion.video>
          )}
        </AnimatePresence>

        {/* Soft Localized Left-Side Gradient Scrim (0-35% text contrast, 60-100% completely clear video) */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/60 via-35% to-transparent to-60% z-2 pointer-events-none" />
      </div>

      {/* Cinematic Blur Layer for Stage 1 -> Stage 2 Transition */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 z-30 bg-white/90 backdrop-blur-xl pointer-events-none flex items-center justify-center"
          >
            <div className="flex items-center gap-3 text-emerald-600 font-bold text-sm tracking-wider font-mono uppercase animate-pulse">
              <Sparkles className="w-5 h-5" /> Transitioning to Sanitrax Solution...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Live Data UI Badges Positioned Right/Edge */}
      <div className="hidden lg:block absolute top-32 right-10 z-20 pointer-events-none animate-float">
        <div className="glass-card-static px-4 py-2.5 flex items-center gap-3 text-xs font-bold text-slate-900 shadow-lg bg-white/90 backdrop-blur-md border border-slate-200/90">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
          <span>LIVE MONITORING</span>
          <span className="text-emerald-600 font-mono font-bold">• Connected</span>
        </div>
      </div>

      <div className="hidden lg:block absolute top-52 right-20 z-20 pointer-events-none animate-float" style={{ animationDelay: '1s' }}>
        <div className="glass-card-static px-4 py-2.5 flex items-center gap-3 text-xs font-bold text-slate-900 shadow-lg bg-white/90 backdrop-blur-md border border-slate-200/90">
          <Droplets className="w-4 h-4 text-teal-600" />
          <span>WATER LEVEL</span>
          <span className="text-slate-900 font-mono font-bold">78% Capacity</span>
        </div>
      </div>

      <div className="hidden lg:block absolute bottom-28 right-14 z-20 pointer-events-none animate-float" style={{ animationDelay: '2s' }}>
        <div className="glass-card-static px-4 py-2.5 flex items-center gap-3 text-xs font-bold text-slate-900 shadow-lg bg-white/90 backdrop-blur-md border border-slate-200/90">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>HYGIENE SCORE</span>
          <span className="text-emerald-600 font-mono font-bold">92% Optimal</span>
        </div>
      </div>

      <div className="hidden lg:block absolute bottom-44 right-28 z-20 pointer-events-none animate-float" style={{ animationDelay: '1.5s' }}>
        <div className="glass-card-static px-4 py-2.5 flex items-center gap-3 text-xs font-bold text-slate-900 shadow-lg bg-white/90 backdrop-blur-md border border-slate-200/90">
          <Activity className="w-4 h-4 text-emerald-600" />
          <span>FOOTFALL TELEMETRY</span>
          <span className="text-slate-900 font-mono font-bold">1,248 Visits Today</span>
        </div>
      </div>

      {/* Main Hero Content Container (Positioned Left: max-width ~620px, 7-8vw left margin) */}
      <div className="container relative z-10">
        <div className="hero-content w-full md:w-[min(620px,48vw)] md:ml-[7vw] lg:ml-[8vw] md:mr-auto text-left space-y-6">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-emerald text-xs font-bold tracking-wider uppercase shadow-sm bg-white/90 border border-emerald-500/30 text-emerald-800"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>PUBLIC SANITATION INFRASTRUCTURE</span>
          </motion.div>

          {/* Dynamic Two-Stage Story Text */}
          <AnimatePresence mode="wait">
            {heroStage === 1 ? (
              <motion.div
                key="stage-1-text"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15] drop-shadow-sm">
                  Public toilets deserve{' '}
                  <span className="text-gradient-emerald block mt-1">better.</span>
                </h1>

                <p className="text-base md:text-lg text-slate-700 max-w-xl leading-relaxed font-semibold">
                  Sanitrax transforms public sanitation from a reactive problem into a connected, measurable and accountable system.
                </p>

                <div className="flex flex-wrap items-center justify-start gap-4 pt-4">
                  <a href="#solutions" className="btn-secondary text-sm shadow-sm bg-white/90 text-slate-800 border-slate-300 hover:border-emerald-600 hover:text-emerald-700 font-bold">
                    Discover Sanitrax
                  </a>
                  <button onClick={handleTransitionToSolution} className="btn-primary text-sm shadow-md">
                    <span>See the Difference</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="stage-2-text"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15] drop-shadow-sm">
                  From neglected to{' '}
                  <span className="text-gradient-teal block mt-1">connected.</span>
                </h1>

                <p className="text-base md:text-lg text-slate-700 max-w-xl leading-relaxed font-semibold">
                  Sanitrax connects toilets, sensors, workers, citizens and city authorities through one intelligent sanitation platform.
                </p>

                <div className="flex flex-wrap items-center justify-start gap-4 pt-4">
                  <a href="#how-it-works" className="btn-primary text-sm shadow-md">
                    <span>Explore How Sanitrax Works</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <button onClick={handleResetToProblem} className="btn-secondary text-sm shadow-sm bg-white/90 text-slate-800 border-slate-300 hover:border-emerald-600 hover:text-emerald-700 font-bold">
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Replay Problem Stage</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Hero;
