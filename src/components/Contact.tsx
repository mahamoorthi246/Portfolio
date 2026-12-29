import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PERSONAL } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const EMAIL_SUBJECT = 'Portfolio Contact – Maha Moorthi';
const EMAIL_BODY =
  'Hi Maha Moorthi,\n\nI came across your AI Engineer portfolio and would like to connect regarding:\n\nBest regards,';
const MAILTO_HREF = `mailto:${PERSONAL.email}?subject=${encodeURIComponent(
  EMAIL_SUBJECT
)}&body=${encodeURIComponent(EMAIL_BODY)}`;
const GMAIL_COMPOSE_HREF = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  PERSONAL.email
)}&su=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(
  EMAIL_BODY
)}`;

const CONTACT_CARDS = [
  {
    label: 'Email',
    value: PERSONAL.email,
    href: MAILTO_HREF,
    icon: Mail,
    external: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/mahamoorthi246',
    href: PERSONAL.socials.github,
    icon: Github,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/maha-moorthi',
    href: PERSONAL.socials.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: 'LeetCode',
    value: 'leetcode.com/u/MahaMoorthi2007',
    href: PERSONAL.socials.leetcode,
    icon: Code2,
    external: true,
  },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = MAILTO_HREF;
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#E5E5E5] bg-[#F8F8F8] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something"
          highlight="Intelligent"
          subtitle="Interested in collaborating on AI/ML projects, discussing Generative AI and LLMs, or connecting about opportunities? Reach out through any channel below."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {CONTACT_CARDS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="minimal-card minimal-card-hover group flex items-center justify-between gap-4 rounded-2xl p-6"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#F1F1F1] text-[#111111] transition-colors duration-200 group-hover:bg-[#111111] group-hover:text-[#FFFFFF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-xs uppercase tracking-wider text-[#888888]">
                      {item.label}
                    </div>
                    <div className="mt-0.5 truncate text-sm font-medium text-[#111111] sm:text-base">
                      {item.value}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[#888888] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#111111]" />
              </motion.a>
            );
          })}
        </div>

        {/* Direct CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="minimal-card mt-8 rounded-3xl p-8 text-center sm:p-10"
        >
          <h3 className="font-display text-2xl font-bold text-[#111111] sm:text-3xl">
            Ready to connect?
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm text-[#666666] sm:text-base">
            Drop me an email directly or copy my address for later.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={GMAIL_COMPOSE_HREF}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Compose an email to Maha Moorthi in Gmail"
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
            >
              <Send className="h-4 w-4" />
              <span>Send an Email</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#111111]" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#111111]" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
