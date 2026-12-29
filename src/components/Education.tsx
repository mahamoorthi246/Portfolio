import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section
      id="education"
      className="relative border-t border-[#E5E5E5] bg-[#F8F8F8] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Education"
          title="Academic"
          highlight="Foundation"
          subtitle="Building strong theoretical and practical foundations in Artificial Intelligence and Data Science."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="minimal-card minimal-card-hover relative overflow-hidden rounded-3xl p-8 sm:p-10"
        >
          {/* Minimalist black left accent */}
          <div className="absolute bottom-0 left-0 top-0 w-1.5 bg-[#111111]" />

          <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#111111] text-[#FFFFFF]">
                <GraduationCap className="h-7 w-7" />
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#666666]">
                  <BookOpen className="h-3.5 w-3.5 text-[#111111]" />
                  <span>Undergraduate Degree</span>
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#111111] sm:text-3xl">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1.5 text-base font-medium text-[#666666] sm:text-lg">
                  {EDUCATION.institution}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {EDUCATION.focus.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-[#E5E5E5] bg-[#F8F8F8] px-3 py-1 font-mono text-xs text-[#111111]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CGPA Highlight Card */}
            <div className="shrink-0 self-start md:self-center">
              <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E5E5E5] bg-[#F1F1F1] px-7 py-5 text-center">
                <div className="mb-1 flex items-center gap-1.5 text-[#666666]">
                  <Award className="h-4 w-4 text-[#111111]" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-widest">
                    CGPA
                  </span>
                </div>
                <div className="font-display text-4xl font-bold tracking-tight text-[#111111]">
                  {EDUCATION.cgpa}
                </div>
                <span className="mt-0.5 font-mono text-xs text-[#888888]">
                  / {EDUCATION.cgpaScale}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
