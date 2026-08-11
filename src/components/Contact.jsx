import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Linkedin, Phone, Send, CheckCircle2, AlertCircle, X, Github } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Contact() {
  const { personalInfo } = PORTFOLIO_DATA;
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [toast, setToast] = useState(null); // null | { type: 'success' | 'error', message: string }

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'YOUR_WEB3FORMS_ACCESS_KEY',
          ...formData,
          subject: formData.subject || `Portfolio Contact from ${formData.name}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setToast({ type: 'success', message: "Message sent successfully! I'll reply as soon as possible." });
        setTimeout(() => setToast(null), 6000);
      } else {
        setStatus('error');
        setToast({ type: 'error', message: 'Something went wrong. Please try emailing me directly.' });
        setTimeout(() => setToast(null), 6000);
      }
    } catch {
      setStatus('error');
      setToast({ type: 'error', message: 'Something went wrong. Please try emailing me directly.' });
      setTimeout(() => setToast(null), 6000);
    }
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-r from-crimson/10 via-royal/15 to-crimson/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-crimson mb-4">
            <Mail className="w-3.5 h-3.5" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            LET'S BUILD <span className="text-gradient-crimson-blue">SOMETHING GREAT</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-crimson to-royal rounded-full mt-4" />
          <p className="mt-4 text-gray-400 max-w-lg text-sm">
            Open for internships, research collaborations, hardware projects, and any exciting opportunities in Quantum, VLSI, or Cloud Engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Left: Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            {/* Email */}
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-4 p-5 glass-panel rounded-2xl border border-white/10 hover:border-crimson/40 transition-all group"
            >
              <div className="p-3 rounded-xl bg-crimson/15 border border-crimson/20 group-hover:bg-crimson/25 transition-colors">
                <Mail className="w-5 h-5 text-crimson" />
              </div>
              <div>
                <p className="text-xs font-mono text-gray-400 mb-0.5">EMAIL</p>
                <p className="text-sm font-semibold text-white group-hover:text-crimson transition-colors break-all">
                  {personalInfo.email}
                </p>
              </div>
            </a>

            {/* Phone */}
            <a
              href={`tel:${personalInfo.phone}`}
              className="flex items-center gap-4 p-5 glass-panel rounded-2xl border border-white/10 hover:border-royal/40 transition-all group"
            >
              <div className="p-3 rounded-xl bg-royal/15 border border-royal/20 group-hover:bg-royal/25 transition-colors">
                <Phone className="w-5 h-5 text-royal" />
              </div>
              <div>
                <p className="text-xs font-mono text-gray-400 mb-0.5">PHONE</p>
                <p className="text-sm font-semibold text-white group-hover:text-royal transition-colors">
                  {personalInfo.phone}
                </p>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 p-5 glass-panel rounded-2xl border border-white/10 hover:border-royal/40 transition-all group"
            >
              <div className="p-3 rounded-xl bg-royal/15 border border-royal/20 group-hover:bg-royal/25 transition-colors">
                <Linkedin className="w-5 h-5 text-royal" />
              </div>
              <div>
                <p className="text-xs font-mono text-gray-400 mb-0.5">LINKEDIN</p>
                <p className="text-sm font-semibold text-white group-hover:text-royal transition-colors">
                  {personalInfo.linkedinName}
                </p>
              </div>
            </a>

            {/* GitHub */}
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 p-5 glass-panel rounded-2xl border border-white/10 hover:border-cyan-500/40 transition-all group"
            >
              <div className="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/20 group-hover:bg-cyan-500/25 transition-colors">
                <Github className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <p className="text-xs font-mono text-gray-400 mb-0.5">GITHUB</p>
                <p className="text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors">
                  {personalInfo.githubName}
                </p>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-center gap-4 p-5 glass-panel rounded-2xl border border-white/10">
              <div className="p-3 rounded-xl bg-emerald-400/10 border border-emerald-400/20">
                <MapPin className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-xs font-mono text-gray-400 mb-0.5">LOCATION</p>
                <p className="text-sm font-semibold text-white">{personalInfo.location}</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-panel p-8 rounded-3xl border border-white/10 space-y-5"
            >
              <h3 className="text-lg font-bold text-white mb-2">Send a Message</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-2">YOUR NAME *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-crimson/50 focus:ring-1 focus:ring-crimson/30 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-2">EMAIL ADDRESS *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-crimson/50 focus:ring-1 focus:ring-crimson/30 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2">SUBJECT</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship Opportunity / Research Collaboration"
                  className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-royal/50 focus:ring-1 focus:ring-royal/30 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2">MESSAGE *</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi Manikanta, I wanted to reach out about..."
                  className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-royal/50 focus:ring-1 focus:ring-royal/30 transition-all resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-crimson to-royal text-white text-sm font-semibold shadow-xl shadow-crimson/20 hover:shadow-crimson/40 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>

            </form>
          </motion.div>

        </div>
      </div>

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 left-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl border backdrop-blur-xl shadow-2xl max-w-sm"
            style={{
              backgroundColor: toast.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 46, 154, 0.15)',
              borderColor: toast.type === 'success' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(255, 46, 154, 0.3)',
            }}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-5.5 h-5.5 text-emerald-400 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-5.5 h-5.5 text-accent-pink flex-shrink-0" />
            )}
            <div className="text-sm font-medium text-white">{toast.message}</div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="ml-2 text-gray-400 hover:text-white transition-colors flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
