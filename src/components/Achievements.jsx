'use client';
import { motion } from 'framer-motion';
import { BsAwardFill } from 'react-icons/bs';
import { MdVerified } from 'react-icons/md';
import { achievements } from '@/data/portfolio';

const accents = [
  {
    color: 'from-green-500/20 to-emerald-500/10',
    border: 'border-green-500/30',
    accent: 'text-green-400',
    badge: 'bg-green-500/10 text-green-400 border-green-500/30',
  },
  {
    color: 'from-cyan-500/20 to-blue-500/10',
    border: 'border-cyan-500/30',
    accent: 'text-cyan-400',
    badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
  },
  {
    color: 'from-amber-500/20 to-orange-500/10',
    border: 'border-amber-500/30',
    accent: 'text-amber-400',
    badge: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  },
  {
    color: 'from-teal-500/20 to-emerald-500/10',
    border: 'border-teal-500/30',
    accent: 'text-teal-400',
    badge: 'bg-teal-500/10 text-teal-400 border-teal-500/30',
  },
];

export default function Achievements() {
  return (
    <section
      className="flex flex-col gap-12 px-6 py-16 max-w-[80%] mx-auto w-full"
      id="achievements"
    >
      <div className="h-px w-full bg-slate-800 mb-4" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-px bg-green-500" />
          <span className="font-body text-green-400 text-xs uppercase tracking-widest font-semibold">
            Highlights
          </span>
        </div>
        <h3 className="font-title text-3xl font-bold flex items-center gap-3">
          <motion.span
            className="w-1.5 h-8 bg-green-500 rounded-full"
            initial={{ height: 0 }}
            whileInView={{ height: 32 }}
            viewport={{ once: true }}
          />
          <span>
            <span className="text-green-500">Key</span>{' '}
            <span className="text-white">Achievements</span>
          </span>
        </h3>
        <p className="font-body text-slate-400 mt-3 max-w-2xl">
          A quick look at the outcomes and strengths that define my work as a
          Senior Frontend Engineer.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map((item, index) => {
          const style = accents[index % accents.length];
          return (
            <motion.div
              key={item.title}
              className={`relative overflow-hidden rounded-2xl border ${style.border} bg-gradient-to-br ${style.color} p-6`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-surface-dark/70 border border-white/10 flex items-center justify-center">
                  <BsAwardFill className={`text-xl ${style.accent}`} />
                </div>
                <span
                  className={`font-body text-xs px-3 py-1 rounded-full border ${style.badge}`}
                >
                  {item.category}
                </span>
              </div>
              <h4 className="font-title text-xl font-bold text-white mb-2 flex items-center gap-2">
                {item.title}
                <MdVerified className={style.accent} />
              </h4>
              <p className="font-body text-slate-300 text-sm leading-relaxed">
                {item.detail}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
