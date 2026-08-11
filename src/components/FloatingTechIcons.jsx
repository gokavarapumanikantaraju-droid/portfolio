import { motion } from 'framer-motion';
import {
  SiPython, SiReact, SiAws, SiArduino, SiTailwindcss,
  SiGit, SiLinux, SiFigma, SiJava, SiC,
} from 'react-icons/si';

const techIcons = [
  { icon: SiPython, label: 'Python', delay: 0, x: 10, y: 10 },
  { icon: SiReact, label: 'React', delay: 0.3, x: 80, y: 20 },
  { icon: SiAws, label: 'AWS', delay: 0.6, x: 20, y: 70 },
  { icon: SiArduino, label: 'Arduino', delay: 0.9, x: 70, y: 60 },
  { icon: SiTailwindcss, label: 'Tailwind', delay: 1.2, x: 50, y: 85 },
  { icon: SiGit, label: 'Git', delay: 1.5, x: 90, y: 40 },
  { icon: SiLinux, label: 'Linux', delay: 1.8, x: 10, y: 40 },
  { icon: SiFigma, label: 'Figma', delay: 2.1, x: 60, y: 10 },
  { icon: SiJava, label: 'Java', delay: 2.4, x: 80, y: 85 },
  { icon: SiC, label: 'C', delay: 2.7, x: 40, y: 40 },
];

export default function FloatingTechIcons() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {techIcons.map((t, i) => {
        const Icon = t.icon;
        return (
          <motion.div
            key={i}
            className="absolute opacity-40 hover:opacity-70 transition-opacity duration-300"
            initial={{ opacity: 0, scale: 0, x: '50%', y: '50%' }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [0.8, 1.1, 0.8],
              x: [
                `${t.x - 5}%`,
                `${t.x + 5}%`,
                `${t.x - 5}%`,
              ],
              y: [
                `${t.y - 5}%`,
                `${t.y + 5}%`,
                `${t.y - 5}%`,
              ],
            }}
            transition={{
              duration: 8 + i * 2,
              delay: t.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: `${10 + (i * 8)}%`,
              top: `${15 + (i % 3 * 25)}%`,
            }}
          >
            <div className="w-8 h-8 rounded-xl bg-dark-card/50 border border-white/10 flex items-center justify-center backdrop-blur-sm">
              <Icon className="w-4 h-4 text-primary-cyan" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
