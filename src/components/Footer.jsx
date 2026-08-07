'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { site, social } from '@/data/portfolio';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-background-dark/80 backdrop-blur-sm border-t border-slate-800/50 mt-16 mb-20 md:mb-0">
      <div className="max-w-[80%] mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm"
          >
            <p>
              © {currentYear} {site.name}. All rights reserved.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <Link
              className="p-2.5 rounded-full bg-surface-dark hover:bg-slate-800 text-slate-400 hover:text-white transition-all hover:scale-110"
              href={social.github}
              target="_blank"
              aria-label="GitHub"
            >
              <FaGithub className="w-5 h-5" />
            </Link>
            <Link
              className="p-2.5 rounded-full bg-surface-dark hover:bg-slate-800 text-slate-400 hover:text-blue-400 transition-all hover:scale-110"
              href={social.linkedin}
              target="_blank"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="w-5 h-5" />
            </Link>
            <Link
              className="p-2.5 rounded-full bg-surface-dark hover:bg-slate-800 text-slate-400 hover:text-green-500 transition-all hover:scale-110"
              href={social.whatsapp}
              target="_blank"
              aria-label="WhatsApp"
            >
              <FaWhatsapp className="w-5 h-5" />
            </Link>
            <Link
              className="p-2.5 rounded-full bg-surface-dark hover:bg-slate-800 text-slate-400 hover:text-red-400 transition-all hover:scale-110"
              href={social.email}
              aria-label="Email"
            >
              <MdEmail className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-6 pt-6 border-t border-slate-800/50"
        >
          <p className="text-slate-500 text-xs">
            Built with{' '}
            <span className="text-green-400 font-semibold">Next.js</span>
            {' & '}
            <span className="text-green-400 font-semibold">Tailwind CSS</span>
            {' · '}
            <span className="text-slate-400">Designed &amp; developed by </span>
            <span className="text-green-400 font-semibold">{site.name}</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
