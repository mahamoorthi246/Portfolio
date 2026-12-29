import { motion } from 'framer-motion';
import { ExternalLink, Github, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { EDUCATION, PERSONAL } from '../data/portfolio';
import type { GitHubUser } from '../types/github';
import { SectionHeading } from './SectionHeading';

interface AboutProps {
  githubUser: GitHubUser | null;
}

export function About({ githubUser }: AboutProps) {
  return (
    <section
      id="about"
      className="relative border-t border-[#E5E5E5] bg-[#F8F8F8] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          title="Driven by"
          highlight="Intelligent Systems"
          subtitle="An undergraduate focused on turning advances in Generative AI, LLMs, and Machine Learning into practical software."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Primary Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="minimal-card minimal-card-hover relative overflow-hidden rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-[#E5E5E5] bg-[#F1F1F1] px-3 py-1 font-mono text-xs text-[#111111]">
              <Sparkles className="h-3.5 w-3.5 text-[#111111]" />
              <span>Profile</span>
            </div>

            <p className="text-lg leading-relaxed text-[#111111] sm:text-xl">
              {PERSONAL.bio}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E5E5E5] bg-[#F8F8F8] p-4">
                <div className="mb-2 flex items-center gap-2 text-[#111111]">
                  <GraduationCap className="h-4 w-4" />
                  <span className="font-mono text-xs uppercase tracking-wider text-[#666666]">
                    Academic Track
                  </span>
                </div>
                <p className="text-sm font-medium text-[#111111]">
                  {EDUCATION.degree}
                </p>
                <p className="mt-1 text-xs text-[#666666]">
                  {EDUCATION.institution}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5E5E5] bg-[#F8F8F8] p-4">
                <div className="mb-2 flex items-center gap-2 text-[#111111]">
                  <Sparkles className="h-4 w-4" />
                  <span className="font-mono text-xs uppercase tracking-wider text-[#666666]">
                    Core Focus
                  </span>
                </div>
                <p className="text-sm font-medium text-[#111111]">
                  Generative AI &amp; Agentic Workflows
                </p>
                <p className="mt-1 text-xs text-[#666666]">
                  LLMs · RAG · Hybrid Retrieval · ML
                </p>
              </div>
            </div>
          </motion.div>

          {/* Live GitHub Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="minimal-card minimal-card-hover flex flex-col justify-between rounded-3xl p-7 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#666666]">
                  <Github className="h-4 w-4 text-[#111111]" />
                  <span>GitHub Profile</span>
                </span>
                {githubUser && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-[#F1F1F1] px-2.5 py-0.5 font-mono text-[11px] text-[#111111]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
                    Live
                  </span>
                )}
              </div>

              <div className="mt-6 flex items-center gap-4">
                {githubUser?.avatar_url ? (
                  <img
                    src={githubUser.avatar_url}
                    alt={githubUser.name || PERSONAL.name}
                    className="h-16 w-16 rounded-2xl border border-[#E5E5E5] object-cover grayscale transition-all duration-300 hover:grayscale-0"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#111111] font-display text-xl font-bold text-[#FFFFFF]">
                    {PERSONAL.shortName}
                  </div>
                )}
                <div>
                  <h3 className="font-display text-xl font-bold text-[#111111]">
                    {githubUser?.name || PERSONAL.name}
                  </h3>
                  <p className="font-mono text-sm text-[#666666]">
                    @{githubUser?.login || PERSONAL.githubUsername}
                  </p>
                </div>
              </div>

              {githubUser?.bio && (
                <p className="mt-4 text-sm leading-relaxed text-[#666666]">
                  {githubUser.bio}
                </p>
              )}

              {githubUser?.location && (
                <div className="mt-3 flex items-center gap-1.5 text-xs text-[#666666]">
                  <MapPin className="h-3.5 w-3.5 text-[#111111]" />
                  <span>{githubUser.location}</span>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-4">
              {githubUser && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] px-4 py-3 text-center">
                    <div className="font-display text-xl font-bold text-[#111111]">
                      {githubUser.public_repos}
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#666666]">
                      Public Repos
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] px-4 py-3 text-center">
                    <div className="font-display text-xl font-bold text-[#111111]">
                      {githubUser.followers}
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#666666]">
                      Followers
                    </div>
                  </div>
                </div>
              )}

              <a
                href={githubUser?.html_url || PERSONAL.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium"
              >
                <Github className="h-4 w-4" />
                <span>View GitHub Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
