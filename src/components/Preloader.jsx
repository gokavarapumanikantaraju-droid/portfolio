import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate floating light blue balls dynamically on mount to avoid hydration mismatch
    const generated = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      size: Math.random() * 12 + 5, // 5px to 17px
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      duration: `${Math.random() * 6 + 6}s`,
      drift: `${Math.random() * 60 - 30}px`,
      maxOpacity: (Math.random() * 0.4 + 0.15).toFixed(2),
    }));
    setParticles(generated);
  }, []);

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
        // Slower and steadier loading increments
        return prev + Math.floor(Math.random() * 3) + 1.2;
      });
    }, 45);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          exit={{ opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white text-slate-900 overflow-hidden"
        >
          {/* Flowing Light Blue Balls in Background - Only active background element */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-70">
            {particles.map((p) => (
              <div
                key={p.id}
                className="float-ball"
                style={{
                  left: p.left,
                  top: '100%',
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                  '--drift': p.drift,
                  '--max-opacity': p.maxOpacity,
                }}
              />
            ))}
          </div>

          <div className="relative z-20 flex flex-col items-center px-4 w-full">
            {/* Text Fill Loader: Integrates progress directly into the name (two lines) */}
            {/* Removed card container boxes and glows to eliminate shadows and text blur */}
            <div className="relative w-fit mx-auto select-none" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
              {/* Background state (unfilled text - light gray) */}
              <div className="text-slate-100 text-center select-none">
                <div className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[0.2em] uppercase leading-none mb-3">
                  GOKAVARAPU
                </div>
                <div className="text-base sm:text-xl lg:text-2xl font-semibold tracking-[0.15em] uppercase leading-none">
                  MANIKANTA RAJU
                </div>
              </div>
              
              {/* Foreground active state (filled text - solid sharp colors to prevent blur) */}
              <div
                className="absolute top-0 left-0 bottom-0 overflow-hidden whitespace-nowrap select-none transition-all duration-100 ease-out"
                style={{ width: `${progress}%` }}
              >
                <div className="text-center select-none w-max">
                  <div className="text-slate-950 font-bold text-4xl sm:text-6xl lg:text-7xl tracking-[0.2em] uppercase leading-none mb-3">
                    GOKAVARAPU
                  </div>
                  <div className="text-sky-500 font-bold text-base sm:text-xl lg:text-2xl tracking-[0.15em] uppercase leading-none">
                    MANIKANTA RAJU<span className="text-sky-400 animate-pulse font-bold">|</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
