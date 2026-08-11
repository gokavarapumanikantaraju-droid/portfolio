import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, Code, Briefcase, Cpu, Award, Mail, X } from 'lucide-react';

const navItems = [
  { name: 'Hero', href: '#hero', icon: User },
  { name: 'About', href: '#about', icon: User },
  { name: 'Research', href: '#research', icon: Cpu },
  { name: 'Projects', href: '#projects', icon: Code },
  { name: 'Experience', href: '#experience', icon: Briefcase },
  { name: 'Skills', href: '#skills', icon: Award },
  { name: 'Achievements', href: '#achievements', icon: Award },
  { name: 'Education', href: '#education', icon: User },
  { name: 'Contact', href: '#contact', icon: Mail },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen(true);
        setQuery('');
      }
      if (e.key === 'Escape') {
        setOpen(false);
        setQuery('');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  const filtered = navItems.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleNav = (href) => {
    setOpen(false);
    setQuery('');
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[8vh]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="w-full max-w-md bg-dark-card/95 border border-dark-border rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 p-4 border-b border-dark-border">
              <Search className="w-4 h-4 text-gray-400" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Type to search sections... (Esc to close)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 bg-transparent text-white placeholder-gray-500 outline-none text-sm font-mono"
              />
              <button
                onClick={() => setOpen(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-64 overflow-y-auto">
              {filtered.length > 0 ? (
                filtered.map((item) => (
                  <motion.button
                    key={item.name}
                    whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.05)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNav(item.href)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-300 hover:text-white transition-colors font-mono"
                  >
                    <item.icon className="w-4 h-4 text-primary-cyan" />
                    {item.name}
                  </motion.button>
                ))
              ) : (
                <div className="px-4 py-6 text-center text-sm text-gray-500 font-mono">
                  No results found.
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
