import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'center',
}: SectionHeadingProps) {
  const alignment =
    align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`mb-14 flex flex-col ${alignment}`}
    >
      <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-[#666666]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
        {title}{' '}
        {highlight && <span className="text-[#666666]">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#666666] sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
