import { motion } from 'framer-motion';
import type { ExperienceItem as ExperienceItemType } from '../types/portfolio';
import { fadeUp } from '../lib/motion';

interface TimelineItemProps {
  item: ExperienceItemType;
}

export function TimelineItem({ item }: TimelineItemProps) {
  return (
    <motion.li className="relative pl-10" variants={fadeUp}>
      <span className="absolute left-0 top-2 h-4 w-4 rounded-full border border-cyan-neon bg-surface shadow-glow" />
      <article className="rounded border border-cyan-neon/15 bg-white/[0.04] p-6 backdrop-blur-xl">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-xl font-bold text-white">{item.role}</h3>
            <p className="mt-1 text-sm font-semibold text-purple-neon">{item.company}</p>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-neon">
            {item.period}
          </p>
        </div>
        <p className="mt-4 leading-7 text-slate-300">{item.summary}</p>
        <ul className="mt-5 grid gap-3 text-sm text-slate-300">
          {item.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-magenta-neon" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </article>
    </motion.li>
  );
}
