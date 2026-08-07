'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MdArrowForward } from 'react-icons/md';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { projects, site } from '@/data/portfolio';

export default function Projects() {
  return (
    <section
      className="flex flex-col gap-12 px-6 py-16 max-w-[80%] mx-auto w-full"
      id="projects"
    >
      <div className="h-px w-full bg-slate-800 mb-4" />
      <motion.div
        className="flex items-center justify-between flex-wrap gap-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="font-title text-3xl font-bold flex items-center gap-3">
          <motion.span
            className="w-1.5 h-8 bg-green-500 rounded-full"
            initial={{ height: 0 }}
            whileInView={{ height: 32 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
          <span>
            <span className="text-green-500">My</span>{' '}
            <span className="text-white">Projects</span>
          </span>
        </h3>
        <Link
          className="font-body text-sm font-medium text-green-400 hover:text-green-300 flex items-center gap-1 border border-green-500/30 px-4 py-2 rounded-full hover:border-green-500 transition-colors"
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          View all <MdArrowForward className="text-base" />
        </Link>
      </motion.div>

      <div className="flex flex-col gap-16">
        {projects.map((project, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.div
              key={project.title}
              className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-0 items-stretch border border-slate-800 rounded-2xl overflow-hidden`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.6 }}
              whileHover={{ borderColor: 'rgba(34,197,94,0.4)' }}
            >
              <div className="w-full lg:w-1/2 min-h-72 relative overflow-hidden shrink-0">
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${project.accent}33 0%, #0b1120 55%, #151e32 100%)`,
                  }}
                />
                <div className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
                <div className="relative h-full min-h-72 flex flex-col items-center justify-center p-8 text-center">
                  <span
                    className="font-title text-5xl font-black mb-3"
                    style={{ color: project.accent }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h4 className="font-title text-2xl font-bold text-white">
                    {project.title}
                  </h4>
                  <p className="font-body text-slate-400 text-sm mt-2 max-w-xs">
                    Live production frontend
                  </p>
                </div>
                <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center font-title font-bold text-white text-sm shadow-lg">
                  {String(index + 1).padStart(2, '0')}
                </div>
              </div>

              <div className="flex flex-col justify-center gap-5 w-full lg:w-1/2 p-8 lg:p-10 bg-surface-dark/40">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-px bg-green-500" />
                  <span className="font-body text-green-400 text-xs uppercase tracking-widest font-semibold">
                    Project {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h4 className="font-title text-2xl lg:text-3xl font-bold leading-tight">
                  <span className="text-green-500">
                    {project.title.split(' ')[0]}
                  </span>
                  <span className="text-white">
                    {' '}
                    {project.title.split(' ').slice(1).join(' ')}
                  </span>
                </h4>

                <p className="font-body text-slate-400 leading-relaxed text-base">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-body px-3 py-1 text-xs font-medium bg-slate-800 text-slate-300 rounded-full border border-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-2 flex-wrap">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white font-title font-bold rounded-full text-sm flex items-center gap-2 transition-colors shadow-lg shadow-green-500/20"
                  >
                    <FaExternalLinkAlt className="text-xs" /> Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 bg-transparent border border-slate-600 text-white font-title font-bold rounded-full text-sm flex items-center gap-2 hover:border-green-500 hover:text-green-400 transition-colors"
                  >
                    <FaGithub /> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
