import { motion } from 'framer-motion';
import { ArrowRight, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL } from '../data/portfolio';
import { AiCoreIllustration } from './AiCoreIllustration';
import { TypingText } from './TypingText';

const SOCIAL_ITEMS = [
  {
    label: 'GitHub',
    href: PERSONAL.socials.github,
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: PERSONAL.socials.linkedin,
    icon: Linkedin,
  },
  {
    label: 'LeetCode',
    href: PERSONAL.socials.leetcode,
    icon: Code2,
  },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#FFFFFF] px-5 pb-20 pt-28 sm:px-8 lg:pt-24"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Text Content */}
        <div className="flex flex-col items-start lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#E5E5E5] bg-[#F8F8F8] px-4 py-1.5 font-mono text-xs font-medium text-[#666666]"
          >
            <span className="h-2 w-2 rounded-full bg-[#111111]" />
            <span>Open to AI / ML Opportunities</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#111111] sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Hi, I&apos;m{' '}
            <span className="whitespace-nowrap text-[#111111]">
              {PERSONAL.name}
            </span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-4 font-display text-xl font-medium text-[#666666] sm:text-2xl lg:text-3xl"
          >
            {PERSONAL.role}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-3 flex flex-wrap items-center gap-2 font-mono text-base text-[#666666] sm:text-lg lg:text-xl"
          >
            <span className="text-[#888888]">&gt;</span>
            <TypingText phrases={PERSONAL.typingRoles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#666666] sm:text-lg"
          >
            Building intelligent, real-world applications powered by{' '}
            <span className="font-medium text-[#111111]">Generative AI</span>,{' '}
            <span className="font-medium text-[#111111]">Large Language Models</span>,{' '}
            <span className="font-medium text-[#111111]">Agentic AI</span>, and{' '}
            <span className="font-medium text-[#111111]">Retrieval-Augmented Generation</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="btn-primary group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold sm:text-base"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="btn-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold sm:text-base"
            >
              <Mail className="h-4 w-4 text-[#111111]" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.48 }}
            className="mt-9 flex items-center gap-3"
          >
            {SOCIAL_ITEMS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="minimal-card minimal-card-hover group inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#111111]"
              >
                <Icon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
              </a>
            ))}
            <span className="ml-2 hidden h-px w-12 bg-[#E5E5E5] sm:inline-block" />
            <span className="hidden font-mono text-xs text-[#888888] sm:inline-block">
              GitHub · LinkedIn · LeetCode
            </span>
          </motion.div>
        </div>

        {/* Monochrome AI Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <AiCoreIllustration />
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#888888] transition-colors hover:text-[#111111] sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
          Scroll
        </span>
        <span className="flex h-7 w-4 items-start justify-center rounded-full border border-[#CCCCCC] p-1">
          <span className="h-1.5 w-1 rounded-full bg-[#111111]" />
        </span>
      </motion.a>
    </section>
  );
}
