import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Copy, Mail, Send, Sparkles } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and project details.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('aanya@editora.studio');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const focusForm = () => {
    nameInputRef.current?.focus();
  };

  return (
    <section id="contact" ref={sectionRef} className="relative overflow-hidden py-20 md:py-28">
      {/* Dramatic curved neon purple light ribbon in background */}
      <div
        className="pointer-events-none absolute -bottom-16 left-0 right-0 h-64 bg-[radial-gradient(ellipse_at_center,rgba(147,51,234,0.22)_0%,transparent_72%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Copy Column */}
        <div className="contact-reveal lg:col-span-6">
          <div className="mb-2 inline-flex items-center gap-2 text-sm font-medium text-purple-300">
            <Sparkles className="h-4 w-4 text-purple-400" aria-hidden="true" />
            <span>Get In Touch</span>
          </div>

          <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
            Let&apos;s <span className="text-neon-purple">Create</span>
            <br />
            Something Amazing <span className="text-neon-purple">Together</span>
          </h2>

          <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-300">
            Have a project in mind? Feel free to reach out. I&apos;d love to collaborate on your
            next film, YouTube series, or brand campaign!
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={focusForm}
              cursorText="Write"
              className="cta-glow group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white"
            >
              <span>Contact Me</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-[#110C20] px-4 py-3 text-xs font-medium text-zinc-200 transition-colors hover:border-purple-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <Mail className="h-3.5 w-3.5 text-purple-400" />
              <span>{copiedEmail ? 'Copied aanya@editora.studio' : 'aanya@editora.studio'}</span>
              <Copy className="h-3 w-3 text-zinc-400" />
            </button>
          </div>
        </div>

        {/* Right Interactive Glassmorphic Form */}
        <div className="contact-reveal relative lg:col-span-6">
          <div className="glass-panel relative rounded-3xl p-6 shadow-[0_24px_80px_rgba(0,0,0,0.6)] sm:p-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="flex min-h-[280px] flex-col items-center justify-center text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-purple-600/25 text-purple-300 ring-1 ring-purple-400/40">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    Message Received!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-300">
                    Thanks, {name}. Aanya will review your brief and respond within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-6 rounded-full border border-purple-400/40 px-5 py-2 text-xs font-semibold text-purple-200 transition-colors hover:bg-purple-600/25 hover:text-white"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  noValidate
                >
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      Your Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      className="w-full rounded-xl border border-purple-500/25 bg-[#090612]/90 px-4 py-3.5 text-sm text-white placeholder-zinc-500 transition-all duration-200 focus:border-purple-400 focus:bg-[#0D091A] focus:outline-none focus:ring-2 focus:ring-purple-500/35"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your Email"
                      className="w-full rounded-xl border border-purple-500/25 bg-[#090612]/90 px-4 py-3.5 text-sm text-white placeholder-zinc-500 transition-all duration-200 focus:border-purple-400 focus:bg-[#0D091A] focus:outline-none focus:ring-2 focus:ring-purple-500/35"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Your Message (e.g., Reels package, YouTube channel, brand launch)"
                      className="w-full resize-none rounded-xl border border-purple-500/25 bg-[#090612]/90 px-4 py-3.5 text-sm text-white placeholder-zinc-500 transition-all duration-200 focus:border-purple-400 focus:bg-[#0D091A] focus:outline-none focus:ring-2 focus:ring-purple-500/35"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-rose-400" role="alert">
                      {error}
                    </p>
                  )}

                  <MagneticButton
                    type="submit"
                    cursorText="Send"
                    className="cta-glow group flex w-full items-center justify-center gap-2.5 rounded-xl py-3.5 text-sm font-semibold text-white"
                  >
                    <span>Send Message</span>
                    <Send className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </MagneticButton>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Paper-plane decorative trail matching reference */}
          <svg
            viewBox="0 0 120 55"
            className="pointer-events-none ml-auto mt-3 hidden h-11 w-24 text-purple-300/60 sm:block"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 38C24 44 38 24 54 30C66 34 74 28 84 18"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d="M84 18L112 8L98 30L92 22L84 18Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};
