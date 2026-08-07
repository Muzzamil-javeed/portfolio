'use client';
import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { FaGithub, FaLinkedin, FaWhatsapp, FaReact } from 'react-icons/fa';
import { MdEmail, MdDownload, MdSend, MdCode } from 'react-icons/md';
import { SiNextdotjs, SiTailwindcss, SiWordpress } from 'react-icons/si';
import {
  site,
  roles,
  techLine,
  heroSummary,
  social,
} from '@/data/portfolio';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 12 },
  },
};

function TypeWriter() {
  const words = [
    { text: site.firstName, color: 'text-white' },
    { text: ` ${site.lastName}`, color: 'text-green-500' },
  ];
  let charIndex = 0;

  return (
    <>
      {words.map((word) => (
        <span key={word.text} className={word.color}>
          {word.text.split('').map((char) => {
            const i = charIndex++;
            return (
              <motion.span
                key={`${word.text}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </>
  );
}

function RoleTyper() {
  const [display, setDisplay] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout;

    if (typing) {
      if (display.length < current.length) {
        timeout = setTimeout(
          () => setDisplay(current.slice(0, display.length + 1)),
          60
        );
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else if (display.length > 0) {
      timeout = setTimeout(() => setDisplay(display.slice(0, -1)), 30);
    } else {
      setRoleIdx((i) => (i + 1) % roles.length);
      setTyping(true);
    }

    return () => clearTimeout(timeout);
  }, [display, typing, roleIdx]);

  const parts = display.split(' ');
  const first = parts[0];
  const rest = parts.slice(1).join(' ');

  return (
    <span>
      <span className="text-green-500">{first}</span>
      {rest && <span className="text-white"> {rest}</span>}
      <span className="animate-pulse text-green-500">|</span>
    </span>
  );
}

export default function Hero() {
  const particlesRef = useRef(null);

  useEffect(() => {
    const particles = particlesRef.current?.children;
    if (!particles) return;

    gsap.to(particles, {
      y: 'random(-100, 100)',
      x: 'random(-100, 100)',
      rotation: 'random(-180, 180)',
      duration: 'random(3, 6)',
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: { amount: 2, from: 'random' },
    });
  }, []);

  const handleResume = () => {
    if (site.resumeUrl) {
      window.open(site.resumeUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative flex flex-col-reverse lg:flex-row items-center justify-center px-6 py-16 gap-12 lg:gap-16 w-full max-w-[80%] mx-auto min-h-[calc(100vh-80px)] overflow-hidden"
      id="home"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(34,197,94,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div
        ref={particlesRef}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        {['</', '/>', '{', '}', '()', '[]', '&&', '=>', '++', '**'].map(
          (symbol, i) => (
            <motion.div
              key={symbol}
              className="absolute text-green-500/10 font-mono text-2xl font-bold"
              style={{ left: `${10 + i * 9}%`, top: `${15 + i * 8}%` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.2 }}
            >
              {symbol}
            </motion.div>
          )
        )}
      </div>

      <motion.div
        className="flex flex-col items-center md:items-start text-center md:text-left gap-6 max-w-2xl w-full z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="space-y-3" variants={itemVariants}>
          <div className="flex items-center gap-3 flex-wrap justify-center md:justify-start">
            <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-surface-dark border border-green-500/30 text-sm font-medium text-green-400">
              Hello, I&apos;m
            </span>
            <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-green-500/10 border border-green-500/30 text-xs font-medium text-green-400">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Available for work
            </span>
          </div>

          <motion.h1
            className="font-title text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight"
            variants={itemVariants}
          >
            <TypeWriter />
          </motion.h1>

          <motion.h2
            className="font-title text-xl md:text-3xl font-bold mt-3 flex items-center gap-2 justify-center md:justify-start flex-wrap"
            variants={itemVariants}
          >
            <MdCode className="text-green-500 text-2xl" />
            <RoleTyper />
          </motion.h2>

          <div className="text-sm md:text-base font-body text-slate-400 mt-3">
            {techLine}
          </div>
        </motion.div>

        <motion.p
          className="font-body text-base md:text-lg text-slate-400 leading-relaxed max-w-lg"
          variants={itemVariants}
        >
          {heroSummary}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 mt-4"
          variants={itemVariants}
        >
          <motion.button
            type="button"
            onClick={handleResume}
            className="h-14 px-8 rounded-full bg-green-500 hover:bg-green-600 text-white font-title font-bold text-base shadow-lg shadow-green-500/25 flex items-center justify-center gap-2 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MdDownload className="text-xl" />
            <span>{site.resumeUrl ? 'Download Resume' : 'Hire Me'}</span>
          </motion.button>
          <motion.button
            type="button"
            onClick={() =>
              document
                .getElementById('contact')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="h-14 px-8 rounded-full border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-white font-title font-bold text-base transition-colors flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MdSend className="text-xl" />
            <span>Contact Me</span>
          </motion.button>
        </motion.div>

        <motion.div
          className="flex md:hidden items-center gap-6 mt-6 pt-6 border-t border-slate-800 w-full justify-center"
          variants={itemVariants}
        >
          {[
            { icon: FaGithub, href: social.github, color: 'hover:text-white' },
            {
              icon: FaLinkedin,
              href: social.linkedin,
              color: 'hover:text-blue-500',
            },
            {
              icon: FaWhatsapp,
              href: social.whatsapp,
              color: 'hover:text-green-500',
            },
            { icon: MdEmail, href: social.email, color: 'hover:text-red-400' },
          ].map((item) => (
            <Link
              key={item.href}
              className={`text-slate-400 ${item.color} transition-colors`}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <item.icon className="w-6 h-6" />
            </Link>
          ))}
        </motion.div>
      </motion.div>

      <ProfileCard />

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
      >
        <span className="font-body text-slate-500 text-sm">Scroll Down</span>
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-slate-600 flex justify-center pt-2"
          animate={{ borderColor: ['#475569', '#22c55e', '#475569'] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-green-500"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

function ProfileCard() {
  return (
    <motion.div
      className="relative shrink-0 z-10"
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, type: 'spring', stiffness: 70, delay: 0.5 }}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        <div className="relative w-72 h-80 md:w-80 md:h-96 lg:w-96 lg:h-[28rem] rounded-2xl overflow-hidden border border-green-500/25 shadow-2xl shadow-green-500/10 bg-surface-dark">
          <Image
            src="/profile.png"
            alt={site.name}
            fill
            className="object-cover object-top"
            priority
            sizes="(max-width: 768px) 288px, (max-width: 1024px) 320px, 384px"
          />
        </div>

        <div className="absolute -top-1.5 -left-1.5 w-8 h-8 border-t-2 border-l-2 border-green-500 rounded-tl-xl" />
        <div className="absolute -top-1.5 -right-1.5 w-8 h-8 border-t-2 border-r-2 border-green-500 rounded-tr-xl" />
        <div className="absolute -bottom-1.5 -left-1.5 w-8 h-8 border-b-2 border-l-2 border-green-500 rounded-bl-xl" />
        <div className="absolute -bottom-1.5 -right-1.5 w-8 h-8 border-b-2 border-r-2 border-green-500 rounded-br-xl" />
      </motion.div>

      <motion.div
        className="absolute -bottom-6 -right-4 bg-surface-dark border border-green-500/30 px-4 py-2 rounded-xl shadow-xl flex items-center gap-2"
        initial={{ opacity: 0, scale: 0, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1.4, type: 'spring', stiffness: 200 }}
      >
        <div className="flex -space-x-2">
          {[
            { icon: FaReact, bg: '#61DAFB', color: 'text-black' },
            { icon: SiNextdotjs, bg: '#ffffff', color: 'text-black' },
            { icon: SiTailwindcss, bg: '#38BDF8', color: 'text-black' },
            { icon: SiWordpress, bg: '#21759B', color: 'text-white' },
          ].map((tech, i) => (
            <div
              key={i}
              className="w-7 h-7 rounded-full p-1 flex items-center justify-center border-2 border-surface-dark"
              style={{ backgroundColor: tech.bg }}
            >
              <tech.icon className={`w-full h-full ${tech.color}`} />
            </div>
          ))}
        </div>
        <div className="text-xs font-title font-bold">
          <span className="block text-green-500">
            {site.experienceYears} Years
          </span>
          <span className="text-slate-400">Experience</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
