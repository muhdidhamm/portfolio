import { motion } from 'framer-motion';
import { ArrowDown, Send } from 'lucide-react';
import { fadeUp, staggerContainer } from '../lib/motion';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
          <motion.p
            className="font-mono text-sm font-semibold uppercase tracking-[0.28em] text-cyan-neon"
            variants={fadeUp}
          >
            Infrastructure // Cloud // Security
          </motion.p>
          <motion.h1
            className="mt-5 max-w-4xl text-4xl font-black leading-tight text-white sm:text-6xl lg:text-7xl"
            variants={fadeUp}
          >
            Muhammad Idham
          </motion.h1>
          <motion.p
            className="mt-4 text-lg font-semibold text-purple-neon sm:text-xl"
            variants={fadeUp}
          >
            System Engineer | Full Stack IT | Cybersecurity & Infrastructure
          </motion.p>
          <motion.p
            className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
            variants={fadeUp}
          >
            I build reliable infrastructure, automation workflows, cloud-ready systems,
            observability platforms, and security-aware operations that keep modern IT environments
            fast, visible, and resilient.
          </motion.p>
          <motion.div className="mt-8 flex flex-col gap-4 sm:flex-row" variants={fadeUp}>
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded border border-cyan-neon bg-cyan-neon px-5 py-3 text-sm font-bold text-surface transition hover:-translate-y-0.5 hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
            >
              View Projects
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded border border-magenta-neon/60 bg-white/5 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-magenta-neon hover:bg-magenta-neon/10 hover:shadow-magenta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-magenta-neon"
            >
              Contact Me
              <Send size={18} aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-md"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
        >
          <div className="rounded border border-cyan-neon/30 bg-surface-soft/70 p-5 shadow-glow backdrop-blur-xl">
            <div className="mb-5 flex items-center gap-2 border-b border-cyan-neon/15 pb-4">
              <span className="h-3 w-3 rounded-full bg-magenta-neon" />
              <span className="h-3 w-3 rounded-full bg-purple-neon" />
              <span className="h-3 w-3 rounded-full bg-cyan-neon" />
              <span className="ml-auto font-mono text-xs text-slate-400">ops-console</span>
            </div>
            <dl className="space-y-5 font-mono text-sm">
              {[
                ['status', 'available'],
                ['focus', 'infra automation'],
                ['monitoring', 'grafana / zabbix / wazuh'],
                ['security', 'hardening + log analysis'],
                ['deploy', 'static-ready'],
              ].map(([term, detail]) => (
                <div key={term} className="grid grid-cols-[7rem_1fr] gap-3">
                  <dt className="text-slate-500">{term}</dt>
                  <dd className="text-cyan-neon">{detail}</dd>
                </div>
              ))}
            </dl>
            <img
              src="/cyber-console.svg"
              alt="Abstract cyberpunk infrastructure monitoring console"
              className="mt-6 aspect-[12/7] w-full rounded border border-white/10 object-cover"
              loading="eager"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
