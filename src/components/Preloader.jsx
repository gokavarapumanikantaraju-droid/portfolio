import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(onComplete, 600);
          }, 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 4;
      });
    }, 40);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white overflow-hidden"
        >
          {/* Ambient Glows */}
          <div className="absolute w-[400px] h-[400px] bg-crimson/20 rounded-full blur-[100px] animate-pulse-slow" />
          <div className="absolute w-[400px] h-[400px] bg-royal/20 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '1s' }} />

          <div className="relative z-10 flex flex-col items-center">
            {/* Spinning Quantum Core Logo */}
            <div className="relative w-24 h-24 mb-8 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-crimson/40 animate-spin-slow" />
              <div className="absolute inset-2 rounded-full border border-dashed border-royal/50 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '8s' }} />
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-crimson to-royal flex items-center justify-center shadow-lg shadow-crimson/30">
                <span className="font-mono text-xs font-bold tracking-tighter text-white">AQVH</span>
              </div>
            </div>

            {/* Name & Loading Title */}
            <h2 className="text-xl font-semibold tracking-wide text-gray-200 mb-2">
              MANIKANTA RAJU
            </h2>
            <p className="text-xs font-mono text-gray-400 tracking-widest uppercase mb-8">
              Initializing Quantum System & Systems Architecture...
            </p>

            {/* Progress Bar Container */}
            <div className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden relative mb-4">
              <motion.div
                className="h-full bg-gradient-to-r from-crimson via-royal to-accent-cyan rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>

            {/* Percentage */}
            <div className="font-mono text-sm text-gray-400">
              {Math.min(progress, 100)}%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
