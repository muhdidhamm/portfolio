import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import { staggerContainer } from '../lib/motion';
import { ProjectCard } from './ProjectCard';
import { SectionTitle } from './SectionTitle';

export function Projects() {
  return (
    <section id="projects" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Projects"
          title="Selected Systems And Security Work"
          description="Infrastructure, monitoring, disaster recovery, and security projects shaped around operational reliability."
        />
        <motion.div
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={staggerContainer}
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
