import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import type { Project } from '../types/portfolio';
import { fadeUp } from '../lib/motion';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      className="flex h-full flex-col rounded border border-purple-neon/20 bg-surface-soft/75 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-purple-neon/50 hover:shadow-magenta"
      variants={fadeUp}
    >
      <div className="flex-1">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-neon">project</p>
        <h3 className="mt-3 text-xl font-bold text-white">{project.title}</h3>
        <p className="mt-4 leading-7 text-slate-300">{project.description}</p>
      </div>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title} technology stack`}>
        {project.stack.map((technology) => (
          <li
            key={technology}
            className="rounded border border-cyan-neon/20 bg-cyan-neon/10 px-3 py-1 font-mono text-xs text-cyan-neon"
          >
            {technology}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.repositoryUrl ? (
          <a
            href={project.repositoryUrl}
            className="inline-flex items-center gap-2 rounded border border-white/15 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-neon hover:text-cyan-neon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} aria-hidden="true" />
            GitHub
          </a>
        ) : null}
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            className="inline-flex items-center gap-2 rounded border border-white/15 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:border-magenta-neon hover:text-magenta-neon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-magenta-neon"
          >
            <ExternalLink size={16} aria-hidden="true" />
            Demo
          </a>
        ) : null}
      </div>
    </motion.article>
  );
}
