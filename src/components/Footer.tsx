import { ArrowUp, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { GMAIL_COMPOSE_HREF, PERSONAL } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#E5E5E5] bg-[#FFFFFF] px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <div className="font-display text-lg font-bold text-[#111111]">
            {PERSONAL.name}{' '}
            <span className="font-mono text-xs font-normal text-[#666666]">
              / AI Engineer
            </span>
          </div>
          <p className="mt-1 text-xs text-[#888888]">
            &copy; {year} {PERSONAL.name}. Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {[
            { label: 'GitHub', href: PERSONAL.socials.github, icon: Github, external: true },
            { label: 'LinkedIn', href: PERSONAL.socials.linkedin, icon: Linkedin, external: true },
            { label: 'LeetCode', href: PERSONAL.socials.leetcode, icon: Code2, external: true },
            { label: 'Email', href: GMAIL_COMPOSE_HREF, icon: Mail, external: true },
          ].map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              aria-label={label}
              title={label}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] text-[#666666] transition-colors hover:border-[#111111] hover:text-[#111111]"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}

          <a
            href="#top"
            aria-label="Back to top"
            title="Back to top"
            className="ml-2 flex h-9 w-9 items-center justify-center rounded-lg bg-[#111111] text-[#FFFFFF] transition-colors hover:bg-[#333333]"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
