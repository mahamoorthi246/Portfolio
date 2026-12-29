import { motion } from 'framer-motion';
import { Bot, Brain, Cpu, Database, Sparkles } from 'lucide-react';

const ORBIT_BADGES = [
  {
    label: 'LLMs',
    icon: Brain,
    position: 'top-2 left-1/2 -translate-x-1/2',
    delay: 0,
  },
  {
    label: 'Agentic AI',
    icon: Bot,
    position: 'top-1/2 -right-2 -translate-y-1/2 sm:-right-5',
    delay: 0.6,
  },
  {
    label: 'RAG',
    icon: Database,
    position: 'bottom-4 right-8 sm:right-12',
    delay: 1.2,
  },
  {
    label: 'GenAI',
    icon: Sparkles,
    position: 'bottom-8 left-4 sm:left-6',
    delay: 1.8,
  },
  {
    label: 'ML / DL',
    icon: Cpu,
    position: 'top-1/3 -left-2 sm:-left-5',
    delay: 2.4,
  },
];

export function AiCoreIllustration() {
  return (
    <div className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center sm:h-[390px] sm:w-[390px] lg:h-[430px] lg:w-[430px]">
      {/* Subtle monochrome circular surface */}
      <div className="absolute inset-8 rounded-full bg-[#F8F8F8]" />

      {/* Outer dashed rotating ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-2 rounded-full border border-dashed border-[#CCCCCC]"
      />

      {/* Secondary thin solid ring */}
      <div className="absolute inset-12 rounded-full border border-[#E5E5E5]" />

      {/* Inner dashed counter-rotating ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-20 rounded-full border border-dashed border-[#D4D4D4]"
      />

      {/* Monochrome SVG Neural Web */}
      <svg
        viewBox="0 0 320 320"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {[
          [160, 160, 160, 42],
          [160, 160, 272, 160],
          [160, 160, 232, 260],
          [160, 160, 82, 250],
          [160, 160, 56, 128],
          [160, 42, 272, 160],
          [272, 160, 232, 260],
          [232, 260, 82, 250],
          [82, 250, 56, 128],
          [56, 128, 160, 42],
        ].map(([x1, y1, x2, y2], idx) => (
          <motion.path
            key={idx}
            d={`M ${x1} ${y1} L ${x2} ${y2}`}
            stroke="#111111"
            strokeWidth="1"
            strokeDasharray="180"
            initial={{ strokeDashoffset: 120, opacity: 0.08 }}
            animate={{ strokeDashoffset: [120, 0, -120], opacity: [0.08, 0.22, 0.08] }}
            transition={{
              duration: 5 + (idx % 3),
              repeat: Infinity,
              delay: idx * 0.3,
              ease: 'easeInOut',
            }}
          />
        ))}
        {/* Subtle node vertices */}
        {[
          [160, 42],
          [272, 160],
          [232, 260],
          [82, 250],
          [56, 128],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3" fill="#111111" fillOpacity="0.25" />
        ))}
      </svg>

      {/* Center Minimalist AI Core */}
      <motion.div
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 flex h-32 w-32 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF] shadow-[0_12px_40px_rgba(17,17,17,0.08)] sm:h-40 sm:w-40"
      >
        <div className="flex flex-col items-center justify-center text-center">
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#111111] text-[#FFFFFF] sm:h-14 sm:w-14">
            <Brain className="h-6 w-6 sm:h-7 sm:w-7" />
          </div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
            AI Core
          </span>
        </div>
      </motion.div>

      {/* Minimal floating concept badges */}
      {ORBIT_BADGES.map(({ label, icon: Icon, position, delay }) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -6, 0],
          }}
          transition={{
            opacity: { duration: 0.5, delay: delay * 0.15 },
            scale: { duration: 0.5, delay: delay * 0.15 },
            y: {
              duration: 4.8,
              repeat: Infinity,
              delay,
              ease: 'easeInOut',
            },
          }}
          className={`absolute z-20 flex items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-1.5 font-mono text-xs font-medium text-[#111111] shadow-[0_6px_18px_rgba(17,17,17,0.06)] ${position}`}
        >
          <Icon className="h-3.5 w-3.5 text-[#111111]" />
          <span>{label}</span>
        </motion.div>
      ))}
    </div>
  );
}
