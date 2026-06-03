import { motion } from 'framer-motion';
import type { SkillCategory } from '../types/portfolio';
import { fadeUp } from '../lib/motion';

interface SkillCardProps {
  category: SkillCategory;
}

export function SkillCard({ category }: SkillCardProps) {
  const Icon = category.icon;

  return (
    <motion.article
      className="group rounded border border-cyan-neon/15 bg-white/[0.04] p-5 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-neon/45 hover:bg-cyan-neon/[0.07] hover:shadow-glow"
      variants={fadeUp}
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded border border-cyan-neon/30 bg-cyan-neon/10 text-cyan-neon">
          <Icon size={21} aria-hidden="true" />
        </span>
        <h3 className="text-lg font-bold text-white">{category.title}</h3>
      </div>
      <ul className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <li
            key={skill}
            className="rounded border border-white/10 bg-surface-soft/80 px-3 py-1.5 font-mono text-xs text-slate-200"
          >
            {skill}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
