import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Contact() {
  const { personalInfo } = PORTFOLIO_DATA;
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      const subject = encodeURIComponent(formData.subject || `Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          ...formData,
          subject: formData.subject || `Portfolio Contact from ${formData.name}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const channels = [
    {
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      chip: 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
      hover: 'hover:border-blue-300 dark:hover:border-blue-700/70',
    },
    {
      label: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      icon: Phone,
      chip: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
      hover: 'hover:border-emerald-300 dark:hover:border-emerald-700/70',
    },
    {
      label: 'LinkedIn',
      value: personalInfo.linkedinName,
      href: personalInfo.linkedin,
      icon: Linkedin,
      external: true,
      chip: 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
      hover: 'hover:border-sky-300 dark:hover:border-sky-700/70',
    },
    {
      label: 'GitHub',
      value: personalInfo.githubName,
      href: personalInfo.github,
      icon: Github,
      external: true,
      chip: 'bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300',
      hover: 'hover:border-violet-300 dark:hover:border-violet-700/70',
    },
  ];

  return (
    <section id="contact" className="py-16 scroll-mt-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/50 border border-teal-200/80 dark:border-teal-800/60 text-[11px] font-mono uppercase tracking-[0.12em] text-teal-700 dark:text-teal-300 mb-3 font-medium">
          <span className="font-semibold">08</span>
          <span className="w-3 h-px bg-teal-400" />
          <span>Contact</span>
        </div>

        <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-slate-900 dark:text-white tracking-tight mb-2">
          Get in Touch
        </h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="h-[3px] w-14 origin-left rounded-full bg-gradient-to-r from-teal-500 to-blue-500 mb-4"
        />
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-8 max-w-xl leading-relaxed">
          Available for graduate engineering roles, hardware/VLSI internships, quantum computing collaborations, and full-stack opportunities.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Direct Channels */}
        <div className="md:col-span-5 space-y-2.5">
          {channels.map((ch, idx) => {
            const Icon = ch.icon;
            return (
              <motion.a
                key={ch.label}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ x: 3 }}
                href={ch.href}
                target={ch.external ? '_blank' : undefined}
                rel={ch.external ? 'noreferrer' : undefined}
                className={`flex items-center gap-3 p-3.5 rounded-xl bg-white/95 dark:bg-[#0F172A]/95 border border-slate-200/80 dark:border-slate-800 ${ch.hover} shadow-sm transition-all`}
              >
                <div className={`p-2 rounded-lg shrink-0 ${ch.chip}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {ch.label}
                  </p>
                  <p className="text-xs sm:text-[13px] font-medium text-slate-800 dark:text-slate-200 truncate">
                    {ch.value}
                  </p>
                </div>
              </motion.a>
            );
          })}

          <motion.div
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.24 }}
            className="flex items-center gap-3 p-3.5 rounded-xl bg-white/95 dark:bg-[#0F172A]/95 border border-slate-200/80 dark:border-slate-800 shadow-sm"
          >
            <div className="p-2 rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Location
              </p>
              <p className="text-xs sm:text-[13px] font-medium text-slate-800 dark:text-slate-200">
                {personalInfo.location}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Compact Message Form */}
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          onSubmit={handleSubmit}
          className="md:col-span-7 bg-white/95 dark:bg-[#0F172A]/95 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-teal-500 dark:focus:border-teal-400 transition-colors"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Email *
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-teal-500 dark:focus:border-teal-400 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Graduate Role / Internship / Collaboration"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-teal-500 dark:focus:border-teal-400 transition-colors"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Message *
            </label>
            <textarea
              name="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-teal-500 dark:focus:border-teal-400 transition-colors resize-none"
            />
          </div>

          {status === 'success' && (
            <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 rounded-lg px-3 py-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Message sent successfully. Thank you for reaching out.</span>
            </div>
          )}

          {status === 'error' && (
            <div className="flex items-center gap-2 text-xs text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/50 rounded-lg px-3 py-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Could not send automatically. Please email {personalInfo.email} directly.</span>
            </div>
          )}

          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={status === 'sending'}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-teal-600 via-blue-600 to-indigo-600 hover:brightness-110 text-white text-xs font-semibold tracking-wide shadow-md shadow-blue-500/20 transition-all disabled:opacity-60"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
