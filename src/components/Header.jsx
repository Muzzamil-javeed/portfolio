'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { HiMenu, HiX } from 'react-icons/hi';
import { AiOutlineHome } from 'react-icons/ai';
import {
  BsPerson,
  BsLightning,
  BsBriefcase,
  BsFolder,
  BsEnvelope,
  BsAward,
} from 'react-icons/bs';
import Logo from './Logo';
import { navItems, site } from '@/data/portfolio';

const iconMap = {
  Home: AiOutlineHome,
  About: BsPerson,
  Skills: BsLightning,
  Experience: BsBriefcase,
  Projects: BsFolder,
  Achievements: BsAward,
  Contact: BsEnvelope,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
};

const mobileMenuVariants = {
  hidden: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.3, when: 'afterChildren' },
  },
  visible: {
    opacity: 1,
    height: 'auto',
    transition: {
      duration: 0.3,
      when: 'beforeChildren',
      staggerChildren: 0.1,
    },
  },
};

const mobileItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
};

export default function Header() {
  const headerRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#');

  useEffect(() => {
    const header = headerRef.current;
    gsap.fromTo(
      header,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );

    const handleScroll = () => {
      const sections = navItems
        .map((item) => item.href.replace('#', ''))
        .filter(Boolean);
      const scrollPosition = window.scrollY + 100;

      for (const section of [...sections].reverse()) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(`#${section}`);
          return;
        }
      }
      setActiveSection('#');
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setIsMenuOpen(false);
    setActiveSection(href);

    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(href.replace('#', ''));
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full border-b border-slate-800/50"
    >
      <div className="absolute inset-0 bg-background-dark/90 backdrop-blur-md" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />

      <div className="relative flex items-center justify-between py-3 w-full md:pl-24">
        <div className="flex items-center justify-between w-full max-w-[80%] mx-auto">
          <motion.button
            type="button"
            className="relative flex items-center justify-center size-10 rounded-lg bg-[#0f172a] border border-green-500/30 overflow-hidden p-1"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleNavClick('#')}
            aria-label="Home"
          >
            <Logo />
          </motion.button>

          <motion.nav
            className="hidden md:flex items-center gap-1"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {navItems.map((item) => {
              const Icon = iconMap[item.name];
              return (
                <motion.div key={item.name} variants={itemVariants}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className={`px-3 py-2 text-sm font-medium rounded-md transition-colors flex items-center gap-2 group relative overflow-hidden ${
                      activeSection === item.href
                        ? 'text-green-400 bg-green-500/10'
                        : 'text-white hover:text-green-400 hover:bg-green-500/10'
                    }`}
                  >
                    {Icon && (
                      <Icon
                        className={`text-lg ${
                          activeSection === item.href
                            ? 'text-green-400'
                            : 'text-green-500 group-hover:text-green-400'
                        }`}
                      />
                    )}
                    {item.name}
                    {activeSection === item.href && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-500"
                        layoutId="activeTab"
                      />
                    )}
                  </button>
                </motion.div>
              );
            })}
          </motion.nav>

          <motion.button
            type="button"
            className="md:hidden flex items-center justify-center size-10 rounded-lg hover:bg-surface-dark transition-colors text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                >
                  <HiX className="text-2xl text-green-500" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                >
                  <HiMenu className="text-2xl" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="md:hidden relative bg-background-dark/95 backdrop-blur-lg border-t border-slate-800/50"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <div className="max-w-[80%] mx-auto px-4 py-4 space-y-2">
              {navItems.map((item) => {
                const Icon = iconMap[item.name];
                return (
                  <motion.div key={item.name} variants={mobileItemVariants}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.href)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        activeSection === item.href
                          ? 'bg-green-500/20 text-white border border-green-500/40'
                          : 'text-white hover:bg-green-500/10 hover:text-green-400'
                      }`}
                    >
                      {Icon && <Icon className="text-xl text-green-500" />}
                      <span className="font-medium">{item.name}</span>
                    </button>
                  </motion.div>
                );
              })}
            </div>
            <div className="max-w-[80%] mx-auto px-4 py-4 border-t border-slate-800/50">
              <p className="text-center text-slate-500 text-sm">
                © {new Date().getFullYear()} {site.name}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
