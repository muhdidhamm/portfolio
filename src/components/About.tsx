import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { fadeUp } from '../lib/motion';
import { SectionTitle } from './SectionTitle';

const focusAreas = [
  'Linux and UNIX systems',
  'Cloud and virtualization',
  'Monitoring and observability',
  'Cybersecurity tools',
  'Automation and scripting',
  'Full-stack development',
];

export function About() {
  return (
    <section id="about" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="About"
          title="Engineering Reliable Systems With Security In Mind"
          description="Infrastructure, cloud operations, monitoring, automation, and security work with a calm operational mindset."
        />

        <motion.div
          className="grid gap-6 lg:grid-cols-[1fr_0.85fr]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUp}
        >
          <article className="rounded border border-cyan-neon/20 bg-white/[0.04] p-6 shadow-glow backdrop-blur-xl sm:p-8">
            <div className="mb-5 flex items-center gap-3 text-cyan-neon">
              <Terminal size={22} aria-hidden="true" />
              <h3 className="font-mono text-sm font-semibold uppercase tracking-[0.22em]">
                professional-summary
              </h3>
            </div>
            <p className="text-base leading-8 text-slate-300 sm:text-lg">
              Muhammad Idham is a system engineer and full-stack IT practitioner focused on keeping
              platforms dependable, observable, and secure. His work spans server administration,
              virtualization, cloud deployment, monitoring, cybersecurity tooling, automation
              scripts, APIs, and internal applications that help teams operate with clarity.
            </p>
            <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
              His approach is pragmatic: make the environment measurable, automate the repeatable
              work, document the recovery path, and keep security controls close to daily
              operations.
            </p>
          </article>

          <aside className="rounded border border-magenta-neon/20 bg-surface-soft/70 p-6 backdrop-blur-xl sm:p-8">
            <h3 className="font-mono text-sm font-semibold uppercase tracking-[0.22em] text-magenta-neon">
              experience-areas
            </h3>
            <ul className="mt-6 grid gap-3">
              {focusAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-3 rounded border border-white/10 bg-white/[0.03] px-4 py-3 text-slate-200"
                >
                  <span className="h-2 w-2 rounded-full bg-cyan-neon shadow-glow" />
                  {area}
                </li>
              ))}
            </ul>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}
