import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Layers,
} from 'lucide-react';
import type { FeaturedProject } from '../data/portfolio';

interface ProjectCardProps {
  project: FeaturedProject;
  onSelect: (project: FeaturedProject) => void;
  index: number;
}

export function ProjectCard({ project, onSelect, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="minimal-card-muted minimal-card-hover group relative flex h-full flex-col overflow-hidden rounded-3xl p-7 sm:p-8"
    >
      {/* Subtle top hairline bar */}
      <div className="absolute left-0 right-0 top-0 h-[2px] bg-[#111111]" />

      <div className="relative z-10 flex h-full flex-col">
        {/* Badge & Featured label */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#111111]">
            <Layers className="h-3 w-3" />
            {project.category}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#888888]">
            Featured
          </span>
        </div>

        {/* Title & Subtitle */}
        <h3 className="font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-[#666666] sm:text-base">
          {project.subtitle}
        </p>

        {/* Description */}
        <p className="mt-4 text-sm leading-relaxed text-[#666666] sm:text-base">
          {project.description}
        </p>

        {/* Highlights */}
        <ul className="mt-5 space-y-2">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-[#666666]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Experimental disclaimer if applicable */}
        {project.experimentalNote && (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#111111]/20 bg-[#FFFFFF] px-4 py-3 text-xs leading-relaxed text-[#666666]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" />
            <span>
              <strong className="font-semibold text-[#111111]">
                Experimental Notice:
              </strong>{' '}
              {project.experimentalNote}
            </span>
          </div>
        )}

        {/* Tech stack */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] font-medium text-[#111111]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
          >
            <Github className="h-4 w-4" />
            <span>View on GitHub</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium"
          >
            <span>Project Overview</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
