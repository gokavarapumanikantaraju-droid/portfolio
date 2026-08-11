import React, { useState, useEffect } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './lib/themeContext';

import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import GalaxyBackground from './components/GalaxyBackground';
import Hero from './components/Hero';
import About from './components/About';
import ResearchQuantum from './components/ResearchQuantum';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SEO from './components/SEO';
import Cursor from './components/Cursor';
import CommandPalette from './components/CommandPalette';



function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (window.scrollY / docHeight) * 100;
      setProgress(scrolled);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-100"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

function AppContent() {
  const { theme } = useTheme();
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <SEO />
      <AnimatePresence mode="wait">
        {!loaded && <Preloader key="preloader" onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <ScrollProgress />
          <GalaxyBackground />
          <Navbar />
          <main>
            <Hero />
            <About />
            <ResearchQuantum />
            <Projects />
            <Experience />
            <Skills />
            <Achievements />
            <Education />
            <Contact />
          </main>
          <Footer />
          <Cursor />
          <CommandPalette />


        </motion.div>
      )}
    </>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <AppContent />
    </HelmetProvider>
  );
}
