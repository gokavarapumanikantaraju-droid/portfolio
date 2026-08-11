import { motion } from 'framer-motion';

export default function QuantumAtom() {
  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      {/* Orbit 1 — fast (electrons) */}
      <motion.div
        className="absolute inset-0 rounded-full border border-primary-cyan/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
      >
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary-cyan shadow-lg"
          animate={{ rotate: -360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '50px 0' }}
        />
      </motion.div>

      {/* Orbit 2 — medium (orbitals) */}
      <motion.div
        className="absolute inset-4 rounded-full border border-primary-purple/20"
        animate={{ rotate: -360 }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      >
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-primary-purple shadow-lg"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '60px 0' }}
        />
      </motion.div>

      {/* Orbit 3 — slow (outer shell) */}
      <motion.div
        className="absolute inset-8 rounded-full border border-accent-teal/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
      >
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent-teal shadow-lg"
          animate={{ rotate: -360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '70px 0' }}
        />
      </motion.div>

      {/* Nucleus */}
      <div className="z-10 w-8 h-8 rounded-full bg-gradient-to-br from-primary-cyan via-primary-purple to-accent-teal flex items-center justify-center shadow-[0_0_30px_rgba(0,229,255,0.4)]">
        <div className="w-3 h-3 rounded-full bg-white animate-pulse" />
      </div>
    </div>
  );
}
