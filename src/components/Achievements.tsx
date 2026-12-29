import { motion } from 'framer-motion';
import { Medal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative border-t border-[#E5E5E5] bg-[#FFFFFF] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Achievements"
          title="Hackathons &"
          highlight="Recognition"
          subtitle="Milestones from competitive hackathons and innovation challenges."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const isWinner = item.tier === 'winner';

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className={`minimal-card-muted minimal-card-hover relative overflow-hidden rounded-3xl p-7 ${
                  isWinner ? 'border-[#111111]' : ''
                }`}
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                      isWinner
                        ? 'bg-[#111111] text-[#FFFFFF]'
                        : 'border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111]'
                    }`}
                  >
                    {isWinner ? (
                      <Trophy className="h-5 w-5" />
                    ) : (
                      <Medal className="h-5 w-5" />
                    )}
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider ${
                      isWinner
                        ? 'bg-[#111111] text-[#FFFFFF]'
                        : 'border border-[#E5E5E5] bg-[#FFFFFF] text-[#666666]'
                    }`}
                  >
                    {item.result}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#666666]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
