import { motion } from 'framer-motion';

export default function HolographicRings() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-primary-cyan/10"
          initial={{ opacity: 0.3, scale: 0.5 }}
          animate={{
            opacity: [0.3, 0.5, 0.3],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={{
            duration: 8,
            delay: i * 1,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            width: `${300 + i * 150}px`,
            height: `${300 + i * 150}px`,
            animation: `glow-pulse ${4 + i}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
}
