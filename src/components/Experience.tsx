import { motion } from 'framer-motion';
import { experienceItems } from '../data/experience';
import { staggerContainer } from '../lib/motion';
import { SectionTitle } from './SectionTitle';
import { TimelineItem } from './TimelineItem';

export function Experience() {
  return (
    <section id="experience" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          eyebrow="Experience"
          title="Operational Timeline"
          description="Role history focused on system engineering, automation, monitoring, infrastructure, and security operations."
        />
        <motion.ol
          className="relative grid gap-6 before:absolute before:left-[7px] before:top-2 before:h-full before:w-px before:bg-cyan-neon/25"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={staggerContainer}
        >
          {experienceItems.map((item) => (
            <TimelineItem key={`${item.role}-${item.period}`} item={item} />
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
