'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaWhatsapp, FaArrowUp, FaArrowDown } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { useLenis } from './useLenis';
import { social } from '@/data/portfolio';

export default function Sidebar() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [scrollDirection, setScrollDirection] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const percent =
        docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;
      setScrollPercent(percent);

      if (scrollTop > lastScrollY) setScrollDirection('down');
      else if (scrollTop < lastScrollY) setScrollDirection('up');

      setLastScrollY(scrollTop);
      setShowScrollTop(percent > 20);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const scrollToTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 2 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBottom = () => {
    if (lenis) lenis.scrollTo('bottom', { duration: 2 });
    else
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: 'smooth',
      });
  };

  const links = [
    { href: social.github, icon: FaGithub, className: 'hover:text-white' },
    {
      href: social.linkedin,
      icon: FaLinkedin,
      className: 'text-blue-400 hover:text-blue-300',
    },
    {
      href: social.whatsapp,
      icon: FaWhatsapp,
      className: 'text-green-500 hover:text-green-400',
    },
    {
      href: social.email,
      icon: MdEmail,
      className: 'text-red-400 hover:text-red-300',
    },
  ];

  return (
    <>
      <aside className="hidden md:flex flex-col items-center justify-center w-24 gap-4 fixed left-0 top-0 h-full z-40 bg-background-dark/50 backdrop-blur-sm border-r border-white/10 pt-16">
        <motion.div
          className="relative w-14 h-14 mb-4"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
        >
          <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
            <circle
              cx="28"
              cy="28"
              r="24"
              fill="none"
              stroke="#1e293b"
              strokeWidth="3"
            />
            <motion.circle
              cx="28"
              cy="28"
              r="24"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={150.8}
              strokeDashoffset={150.8 - (150.8 * scrollPercent) / 100}
              style={{ transition: 'stroke-dashoffset 0.1s ease-out' }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#22c55e" />
                <stop offset="50%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-bold text-green-500">
              {scrollPercent}%
            </span>
          </div>
        </motion.div>

        <div className="h-px w-8 bg-slate-700 my-2" />

        {links.map((link) => (
          <Link
            key={link.href}
            className={`p-3 rounded-full bg-surface-dark hover:bg-slate-800 text-slate-400 transition-all hover:scale-110 ${link.className}`}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <link.icon className="w-5 h-5" />
          </Link>
        ))}

        <div className="h-16 w-px bg-gradient-to-b from-slate-700 to-transparent mt-2" />

        <div className="flex flex-col gap-2 mt-2">
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                type="button"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={scrollToTop}
                className="p-3 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/25 transition-colors"
              >
                <FaArrowUp className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {scrollPercent < 90 && (
              <motion.button
                type="button"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={scrollToBottom}
                className="p-3 rounded-full bg-surface-dark border border-slate-700 text-slate-400 hover:text-white hover:border-green-500/50 transition-all"
              >
                <FaArrowDown className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {scrollDirection && (
            <motion.div
              key={scrollDirection}
              initial={{ opacity: 0, y: scrollDirection === 'down' ? -10 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-4 left-1/2 -translate-x-1/2"
            >
              <div
                className={`w-2 h-2 rounded-full ${
                  scrollDirection === 'down' ? 'bg-green-500' : 'bg-white'
                }`}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </aside>

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background-dark/90 backdrop-blur-lg border-t border-slate-800/50">
        <div className="h-1 bg-slate-800 w-full">
          <motion.div
            className="h-full bg-green-500"
            style={{ width: `${scrollPercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between px-4 py-3">
          <div className="relative w-10 h-10">
            <svg className="w-10 h-10 -rotate-90" viewBox="0 0 40 40">
              <circle
                cx="20"
                cy="20"
                r="16"
                fill="none"
                stroke="#1e293b"
                strokeWidth="2"
              />
              <circle
                cx="20"
                cy="20"
                r="16"
                fill="none"
                stroke="#22c55e"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={100.5}
                strokeDashoffset={100.5 - (100.5 * scrollPercent) / 100}
                style={{ transition: 'stroke-dashoffset 0.1s ease-out' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[10px] font-bold text-green-500">
                {scrollPercent}%
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                className={`p-2 rounded-full bg-surface-dark hover:bg-slate-800 text-slate-400 transition-all ${link.className}`}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <link.icon className="w-5 h-5" />
              </Link>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              type="button"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileTap={{ scale: 0.9 }}
              onClick={scrollToTop}
              className="fixed bottom-20 right-4 p-3 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/25 z-50"
            >
              <FaArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
