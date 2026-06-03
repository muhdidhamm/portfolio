import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';
import { staggerContainer } from '../lib/motion';
import { SectionTitle } from './SectionTitle';
import { SkillCard } from './SkillCard';

export function Skills() {
  return (
    <section id="skills" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Skills"
          title="A Stack Built For Real Operations"
          description="Infrastructure depth, security awareness, automation habits, and application skills organized for quick scanning."
        />
        <motion.div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
        >
          {skillCategories.map((category) => (
            <SkillCard key={category.title} category={category} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
