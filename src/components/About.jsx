'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MdSchool,
  MdPerson,
  MdEmail,
  MdWork,
  MdLocationOn,
  MdQuestionAnswer,
} from 'react-icons/md';
import { IoChevronDown } from 'react-icons/io5';
import {
  site,
  summary,
  aboutInfo,
  languages,
  skillCategories,
  experiences,
  education,
  faqs,
} from '@/data/portfolio';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 12 },
  },
};

const infoItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 100, damping: 12 },
  },
};

const infoIcons = {
  name: MdPerson,
  email: MdEmail,
  experience: MdWork,
  location: MdLocationOn,
};

const infoColors = {
  name: 'text-green-400',
  email: 'text-violet-400',
  experience: 'text-white',
  location: 'text-green-500',
};

function SectionHeading({ green, white }) {
  return (
    <motion.h3
      className="font-title text-3xl font-bold flex items-center gap-3"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <motion.span
        className="w-1.5 h-8 bg-green-500 rounded-full"
        initial={{ height: 0 }}
        whileInView={{ height: 32 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
      <span>
        <span className="text-green-500">{green}</span>
        {white && <span className="text-white"> {white}</span>}
      </span>
    </motion.h3>
  );
}

export default function About() {
  return (
    <section
      className="w-full px-6 pb-20 max-w-[80%] mx-auto flex flex-col gap-16 relative z-10"
      id="about"
    >
      <div className="h-px w-full bg-slate-800 mb-4" />
      <motion.div
        className="flex flex-col gap-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <AboutMe />
        <Skills />
      </motion.div>
      <motion.div
        className="grid grid-cols-1 xl:grid-cols-2 gap-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <Experience />
        <Education />
      </motion.div>
      <FAQ />
    </section>
  );
}

function AboutMe() {
  return (
    <motion.div className="space-y-6" variants={itemVariants}>
      <SectionHeading green="About" white="Me" />
      <motion.div
        className="border border-slate-800 rounded-2xl p-6 lg:p-8 shadow-xl relative overflow-hidden bg-surface-dark/30"
        whileHover={{ borderColor: 'rgba(34,197,94,0.3)' }}
      >
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-green-500/50 rounded-t-2xl" />

        {summary.map((paragraph, index) => (
          <motion.p
            key={index}
            className={`font-body text-slate-300 leading-relaxed text-lg relative z-10 ${index > 0 ? 'mt-4' : ''}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + index * 0.1 }}
          >
            {index === 0 ? (
              <>
                I&apos;m{' '}
                <span className="text-white font-semibold">{site.name}</span>
                , a Senior Frontend Engineer with 4+ years of experience
                building responsive, scalable, and high-performance web
                applications using{' '}
                <span className="text-green-400">
                  React.js, Next.js, JavaScript, and WordPress
                </span>
                .
              </>
            ) : (
              paragraph
            )}
          </motion.p>
        ))}

        <motion.div
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 relative z-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {aboutInfo.map((item) => {
            const Icon = infoIcons[item.key];
            return (
              <motion.div
                key={item.label}
                className="flex items-center gap-3 border-l-2 border-slate-700 pl-4"
                variants={infoItemVariants}
                whileHover={{ x: 5, borderColor: '#22c55e' }}
              >
                <Icon className={`text-2xl ${infoColors[item.key]}`} />
                <div className="flex flex-col">
                  <span className="font-body text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">
                    {item.label}
                  </span>
                  <span className="font-body text-white font-medium">
                    {item.value}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-8 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <h4 className="font-title text-sm uppercase tracking-widest text-slate-500 font-semibold mb-4">
            Languages
          </h4>
          <div className="flex flex-col gap-3">
            {languages.map((lang) => (
              <div key={lang.name} className="flex items-center gap-4">
                <span
                  className={`font-body text-sm font-medium w-24 ${
                    lang.tone === 'green' ? 'text-green-400' : 'text-blue-400'
                  }`}
                >
                  {lang.name}
                </span>
                <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      backgroundColor:
                        lang.tone === 'green' ? '#22c55e' : '#60a5fa',
                    }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.bar}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.7, ease: 'easeOut' }}
                  />
                </div>
                <span className="font-body text-xs text-slate-500 w-28 text-right">
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function Skills() {
  return (
    <motion.div className="space-y-8" id="skills" variants={itemVariants}>
      <SectionHeading green="Skills" white="" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={category.title}
            className="border border-slate-800 rounded-2xl p-6 shadow-xl overflow-hidden relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIndex * 0.08, duration: 0.5 }}
            whileHover={{ borderColor: 'rgba(34,197,94,0.3)' }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
              style={{ backgroundColor: category.accent, opacity: 0.7 }}
            />
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-1 h-6 rounded-full"
                style={{ backgroundColor: category.accent }}
              />
              <h4 className="font-title text-lg font-bold">
                <span style={{ color: category.accent }}>{category.title}</span>
                <span className="text-white">{category.rest}</span>
              </h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="font-body px-3 py-1.5 text-xs font-medium bg-slate-800/60 text-slate-300 rounded-lg border border-slate-700/60 hover:border-green-500/40 hover:text-green-300 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function Experience() {
  return (
    <motion.div className="space-y-6" id="experience" variants={itemVariants}>
      <SectionHeading green="Experience" white="" />
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.title + exp.company}
            className="relative pl-8 before:absolute before:left-3 before:top-0 before:h-full before:w-px before:bg-slate-800"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
          >
            <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-surface-dark border-2 border-green-500 flex items-center justify-center">
              <motion.div
                className="w-2 h-2 rounded-full bg-green-500"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <motion.div
              className="border border-slate-800 p-5 rounded-xl"
              whileHover={{ x: 5, borderColor: 'rgba(34,197,94,0.3)' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-1">
                <h4 className="font-title text-lg font-bold text-white">
                  <span className="text-green-500">
                    {exp.title.split(' ')[0]}
                  </span>{' '}
                  {exp.title.split(' ').slice(1).join(' ')}
                </h4>
                <span className="font-body text-xs font-mono py-1 px-2 rounded bg-slate-800 text-green-400 w-fit">
                  {exp.period}
                </span>
              </div>
              <p className="font-body text-sm font-medium text-slate-300 mb-3">
                {exp.company} · {exp.location}
              </p>
              <ul className="space-y-1.5">
                {exp.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 font-body text-sm text-slate-400 leading-relaxed"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function Education() {
  return (
    <motion.div className="space-y-6" id="education" variants={itemVariants}>
      <SectionHeading green="Education" white="" />
      <div className="space-y-4">
        {education.map((edu, index) => (
          <motion.div
            key={edu.title}
            className="border border-slate-800 p-5 rounded-xl flex gap-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            whileHover={{ x: 5, borderColor: 'rgba(34,197,94,0.3)' }}
          >
            <div className="w-12 h-12 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center shrink-0">
              <MdSchool className="text-green-400 text-2xl" />
            </div>
            <div>
              <h4 className="font-title text-lg font-bold text-white">
                <span className="text-green-500">
                  {edu.title.split(' ')[0]}
                </span>{' '}
                {edu.title.split(' ').slice(1).join(' ')}
              </h4>
              <p className="font-body text-green-400 font-medium text-sm mb-1">
                {edu.institution}
              </p>
              <p className="font-body text-slate-500 text-xs mb-2">
                {edu.period}
              </p>
              <p className="font-body text-slate-400 text-sm">
                {edu.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <motion.div
      className="space-y-6"
      id="faq"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <SectionHeading green="Frequently" white="Asked Questions" />
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <motion.div
            key={faq.question}
            className="border border-slate-800 rounded-2xl overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            whileHover={{ borderColor: 'rgba(34,197,94,0.3)' }}
          >
            <button
              type="button"
              className="w-full p-5 flex items-center justify-between text-left"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                  <MdQuestionAnswer className="text-green-400 text-lg" />
                </div>
                <span className="font-title text-base font-semibold text-white">
                  {faq.question}
                </span>
              </div>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-green-500"
              >
                <IoChevronDown className="text-xl" />
              </motion.div>
            </button>
            <motion.div
              initial={false}
              animate={{
                height: openIndex === index ? 'auto' : 0,
                opacity: openIndex === index ? 1 : 0,
              }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 ml-12 border-l-2 border-green-500/20 pl-4">
                <p className="font-body text-slate-300 leading-relaxed text-sm">
                  {faq.answer}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
