import { motion } from 'framer-motion';
import {
  Bot,
  Brain,
  Cpu,
  Database,
  MessageSquare,
  Network,
  Sparkles,
} from 'lucide-react';
import { AREAS_OF_INTEREST, type InterestItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<InterestItem['icon'], React.ComponentType<{ className?: string }>> = {
  sparkles: Sparkles,
  brain: Brain,
  bot: Bot,
  database: Database,
  cpu: Cpu,
  network: Network,
  messageSquare: MessageSquare,
};

export function Interests() {
  return (
    <section
      id="interests"
      className="relative border-t border-[#E5E5E5] bg-[#FFFFFF] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Areas of Interest"
          title="Exploring the Frontier of"
          highlight="Modern AI"
          subtitle="Core domains where I invest my curiosity, experimentation, and project engineering."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS_OF_INTEREST.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            const isLastOdd =
              idx === AREAS_OF_INTEREST.length - 1 &&
              AREAS_OF_INTEREST.length % 3 === 1;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className={`minimal-card-muted minimal-card-hover group relative rounded-2xl p-6 ${
                  isLastOdd ? 'sm:col-span-2 lg:col-span-1 lg:col-start-2' : ''
                }`}
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] transition-colors duration-200 group-hover:bg-[#111111] group-hover:text-[#FFFFFF]">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="font-display text-lg font-semibold text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#666666]">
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
