import { motion } from 'framer-motion';
import {
  Brain,
  Code2,
  Database,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<SkillCategory['icon'], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  brain: Brain,
  sparkles: Sparkles,
  server: Server,
  database: Database,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-[#E5E5E5] bg-[#F8F8F8] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & Technologies I"
          highlight="Work With"
          subtitle="A practical stack spanning programming languages, AI/ML frameworks, Generative AI architectures, APIs, vector databases, and developer tooling."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((group, idx) => {
            const Icon = ICON_MAP[group.icon];

            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="minimal-card minimal-card-hover group rounded-2xl p-6"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#F1F1F1] text-[#111111] transition-colors duration-200 group-hover:bg-[#111111] group-hover:text-[#FFFFFF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#111111]">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#E5E5E5] bg-[#F8F8F8] px-3.5 py-2 font-mono text-xs font-medium text-[#111111] transition-colors duration-200 hover:border-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
