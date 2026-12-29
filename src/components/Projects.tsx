import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  GitFork,
  Github,
  Star,
  X,
} from 'lucide-react';
import {
  FEATURED_PROJECTS,
  PERSONAL,
  type FeaturedProject,
} from '../data/portfolio';
import type { GitHubRepo } from '../types/github';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';

interface ProjectsProps {
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
}

export function Projects({ repos, loading, error }: ProjectsProps) {
  const [selectedProject, setSelectedProject] =
    useState<FeaturedProject | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="relative border-t border-[#E5E5E5] bg-[#FFFFFF] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Featured AI"
          highlight="Projects"
          subtitle="Curated projects showcasing Agentic AI, hybrid retrieval (RAG), audio intelligence, and real-world engineering workflows."
        />

        {/* Curated Featured Projects */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </div>

        {/* Live GitHub Repositories Section */}
        <div className="mt-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#666666]">
                <FolderGit2 className="h-4 w-4 text-[#111111]" />
                <span>Synced via GitHub API</span>
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#111111] sm:text-3xl">
                More Public Repositories
              </h3>
            </div>

            <a
              href={PERSONAL.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium"
            >
              <Github className="h-4 w-4" />
              <span>All Repositories</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="minimal-card-muted h-44 animate-pulse rounded-2xl p-6"
                >
                  <div className="h-5 w-2/3 rounded bg-[#E5E5E5]" />
                  <div className="mt-4 h-3 w-full rounded bg-[#E5E5E5]" />
                  <div className="mt-2 h-3 w-4/5 rounded bg-[#E5E5E5]" />
                  <div className="mt-8 flex gap-2">
                    <div className="h-4 w-16 rounded bg-[#E5E5E5]" />
                    <div className="h-4 w-12 rounded bg-[#E5E5E5]" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="minimal-card-muted flex flex-col items-center justify-center rounded-2xl px-6 py-10 text-center">
              <Github className="mb-3 h-8 w-8 text-[#666666]" />
              <p className="text-sm text-[#666666]">
                Could not fetch additional repositories from GitHub right now.
              </p>
              <a
                href={PERSONAL.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] underline underline-offset-4 hover:text-[#333333]"
              >
                <span>Browse GitHub directly</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ) : repos.length === 0 ? (
            <div className="minimal-card-muted flex flex-col items-center justify-center rounded-2xl px-6 py-10 text-center">
              <p className="text-sm text-[#666666]">
                My featured projects above represent the latest public builds.
                Check GitHub for upcoming repositories.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo, idx) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                  className="minimal-card-muted minimal-card-hover group flex h-full flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5 text-[#111111]">
                        <FolderGit2 className="h-5 w-5 shrink-0" />
                        <h4 className="break-words font-display text-base font-semibold text-[#111111]">
                          {repo.name}
                        </h4>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#888888] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#111111]" />
                    </div>

                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#666666]">
                      {repo.description ||
                        'Public repository on GitHub exploring code, experiments, and engineering concepts.'}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-[#666666]">
                    <div className="flex items-center gap-2">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[#111111]">
                          <span className="h-2 w-2 rounded-full bg-[#111111]" />
                          {repo.language}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 font-mono">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-[#888888]" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3.5 w-3.5 text-[#888888]" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Project Overview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/40 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="minimal-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-7 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project overview"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] transition-colors hover:bg-[#F1F1F1]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-[#F1F1F1] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#111111]">
                {selectedProject.category}
              </span>

              <h3
                id="project-modal-title"
                className="mt-4 pr-10 font-display text-2xl font-bold text-[#111111] sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-base font-medium text-[#666666]">
                {selectedProject.subtitle}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#666666] sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-[#888888]">
                  Key Capabilities
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-[#111111]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedProject.experimentalNote && (
                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#111111]/20 bg-[#F8F8F8] px-4 py-3 text-xs leading-relaxed text-[#666666] sm:text-sm">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" />
                  <span>
                    <strong className="font-semibold text-[#111111]">
                      Experimental Notice:
                    </strong>{' '}
                    {selectedProject.experimentalNote}
                  </span>
                </div>
              )}

              <div className="mt-6">
                <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-[#888888]">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-[#E5E5E5] bg-[#F1F1F1] px-3 py-1.5 font-mono text-xs text-[#111111]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                >
                  <Github className="h-4 w-4" />
                  <span>Open Repository</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="btn-secondary rounded-xl px-5 py-2.5 text-sm font-medium"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
