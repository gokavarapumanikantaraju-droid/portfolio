import React, { useState } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig, motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';

import SEO from './components/SEO';
import OpeningIntro from './components/OpeningIntro';
import Sidebar from './components/Sidebar';
import ProfileSection from './components/ProfileSection';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ResearchPublication from './components/ResearchPublication';
import Skills from './components/Skills';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-blue-600 via-violet-500 to-cyan-400 no-print"
    />
  );
}

function AppContent() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="relative min-h-screen bg-[#F6F8FC] dark:bg-[#070C18] text-slate-900 dark:text-slate-100 overflow-x-clip">
      <SEO />
      <AnimatePresence>
        {showIntro && (
          <OpeningIntro onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>
      <ScrollProgressBar />

      {/* Tasteful, soft fixed ambient color wash */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-0 no-print">
        <div className="animate-ambient-drift absolute -top-24 right-[-6%] w-[460px] h-[460px] rounded-full bg-gradient-to-br from-blue-400/18 via-indigo-400/12 to-transparent dark:from-blue-600/18 dark:via-violet-600/12 blur-[90px]" />
        <div className="animate-ambient-drift-reverse absolute top-[40%] left-[22%] w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-cyan-400/12 via-teal-400/10 to-transparent dark:from-cyan-500/12 dark:via-emerald-500/10 blur-[100px]" />
        <div className="animate-ambient-drift absolute -bottom-24 right-[8%] w-[440px] h-[440px] rounded-full bg-gradient-to-tl from-violet-400/15 via-fuchsia-300/10 to-transparent dark:from-violet-600/16 dark:via-indigo-500/10 blur-[95px]" />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row min-h-screen max-w-[1440px] mx-auto">
        {/* Sticky Identity Rail (Desktop) & Compact Header (Mobile) */}
        <Sidebar onOpenResume={() => setResumeOpen(true)} />

        {/* Main Portfolio Dossier Column */}
        <main className="flex-1 min-w-0 px-5 sm:px-8 lg:px-14 xl:px-16 py-8 sm:py-12 lg:py-14 no-print">
          <div className="max-w-3xl xl:max-w-[840px]">
            <ProfileSection onOpenResume={() => setResumeOpen(true)} />
            <Education />
            <Experience />
            <Projects />
            <ResearchPublication />
            <Skills />
            <Credentials />
            <Contact />
            <Footer onOpenResume={() => setResumeOpen(true)} />
          </div>
        </main>
      </div>

      {/* Animated Resume PDF Modal */}
      <AnimatePresence>
        {resumeOpen && (
          <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <AppContent />
      </MotionConfig>
    </HelmetProvider>
  );
}
