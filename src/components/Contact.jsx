'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { MdEmail, MdLocationOn, MdSend, MdPhone } from 'react-icons/md';
import { IoCheckmarkCircle } from 'react-icons/io5';
import { site, social } from '@/data/portfolio';

const contactInfo = [
  {
    icon: MdEmail,
    label: 'Email',
    value: site.email,
    href: social.email,
    color: 'text-violet-400',
    bgColor: 'bg-violet-500/10 border-violet-500/30',
    iconBg: 'bg-violet-500/20',
  },
  {
    icon: FaWhatsapp,
    label: 'WhatsApp',
    value: site.phone,
    href: social.whatsapp,
    color: 'text-green-400',
    bgColor: 'bg-green-500/10 border-green-500/30',
    iconBg: 'bg-green-500/20',
  },
  {
    icon: MdPhone,
    label: 'Phone',
    value: site.phone,
    href: `tel:+${site.phoneRaw}`,
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10 border-cyan-500/30',
    iconBg: 'bg-cyan-500/20',
  },
  {
    icon: MdLocationOn,
    label: 'Location',
    value: site.location,
    href: null,
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10 border-amber-500/30',
    iconBg: 'bg-amber-500/20',
  },
];

const socialLinks = [
  {
    icon: FaGithub,
    label: 'GitHub',
    href: social.github,
    color: 'hover:text-white hover:bg-slate-700',
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    href: social.linkedin,
    color: 'hover:text-sky-400 hover:bg-sky-500/20',
  },
  {
    icon: FaWhatsapp,
    label: 'WhatsApp',
    href: social.whatsapp,
    color: 'hover:text-green-400 hover:bg-green-500/20',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
        formData.subject || 'Portfolio Inquiry'
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      )}`;
      window.location.href = mailto;
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: 'Portfolio Contact Form',
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        setError('Something went wrong. Please try emailing me directly.');
      }
    } catch {
      setError('Something went wrong. Please try emailing me directly.');
    }

    setIsSubmitting(false);
  };

  return (
    <section className="w-full px-6 py-20 max-w-[80%] mx-auto" id="contact">
      <div className="h-px w-full bg-slate-800 mb-12" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <motion.h3
          className="text-3xl font-bold text-white flex items-center gap-3 mb-8"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <motion.span
            className="w-1.5 h-8 bg-green-500 rounded-full"
            initial={{ height: 0 }}
            whileInView={{ height: 32 }}
            viewport={{ once: true }}
          />
          <span>
            <span className="text-green-500">Contact</span>{' '}
            <span className="text-white">With Me</span>
          </span>
        </motion.h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-body text-slate-400 leading-relaxed">
              Looking for a Senior Frontend Engineer for your next React,
              Next.js, or WordPress project? Let&apos;s talk — I&apos;m open to
              freelance, remote, and full-time opportunities.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href || undefined}
                  target={item.href?.startsWith('http') ? '_blank' : undefined}
                  rel={
                    item.href?.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className={`border rounded-2xl p-4 ${item.bgColor} transition-transform hover:-translate-y-1 ${!item.href ? 'pointer-events-none' : ''}`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl ${item.iconBg} flex items-center justify-center mb-3`}
                  >
                    <item.icon className={`text-xl ${item.color}`} />
                  </div>
                  <p className="font-body text-xs uppercase tracking-wider text-slate-500 mb-1">
                    {item.label}
                  </p>
                  <p className="font-body text-sm text-white font-medium break-all">
                    {item.value}
                  </p>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className={`p-3 rounded-full bg-surface-dark text-slate-400 transition-all ${link.color}`}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="border border-slate-800 rounded-2xl p-6 lg:p-8 bg-surface-dark/30 space-y-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
                <IoCheckmarkCircle className="text-5xl text-green-400" />
                <h4 className="font-title text-xl font-bold text-white">
                  Message Sent
                </h4>
                <p className="font-body text-slate-400 text-sm">
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-xl bg-slate-900/70 border border-slate-700 px-4 py-3 text-sm text-white outline-none focus:border-green-500"
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-xl bg-slate-900/70 border border-slate-700 px-4 py-3 text-sm text-white outline-none focus:border-green-500"
                  />
                </div>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full rounded-xl bg-slate-900/70 border border-slate-700 px-4 py-3 text-sm text-white outline-none focus:border-green-500"
                />
                <textarea
                  name="message"
                  required
                  rows={6}
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full rounded-xl bg-slate-900/70 border border-slate-700 px-4 py-3 text-sm text-white outline-none focus:border-green-500 resize-none"
                />
                {error && (
                  <p className="text-sm text-red-400 font-body">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 rounded-full bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white font-title font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <MdSend />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </>
            )}
          </motion.form>
        </div>
      </motion.div>
    </section>
  );
}
