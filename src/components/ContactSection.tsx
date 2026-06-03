import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { contactLinks } from '../data/contact';
import { fadeUp, staggerContainer } from '../lib/motion';
import { SectionTitle } from './SectionTitle';

export function ContactSection() {
  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Contact"
          title="Open A Secure Channel"
          description="Reach out for infrastructure work, security tooling, automation, monitoring, cloud operations, or full-stack IT projects."
        />
        <motion.div
          className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.article
            className="rounded border border-magenta-neon/25 bg-surface-soft/80 p-6 backdrop-blur-xl sm:p-8"
            variants={fadeUp}
          >
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-magenta-neon">
              contact-ready
            </p>
            <h3 className="mt-4 text-2xl font-bold text-white">
              Let&apos;s build resilient systems.
            </h3>
            <p className="mt-4 leading-7 text-slate-300">
              Available for conversations around dependable infrastructure, secure operations,
              automation workflows, monitoring strategy, and practical engineering delivery.
            </p>
            <a
              href="mailto:idham@example.com"
              className="mt-7 inline-flex items-center gap-2 rounded border border-cyan-neon bg-cyan-neon px-5 py-3 text-sm font-bold text-surface transition hover:-translate-y-0.5 hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
            >
              Send Email
              <Send size={18} aria-hidden="true" />
            </a>
          </motion.article>

          <motion.div className="grid gap-4" variants={staggerContainer}>
            {contactLinks.map((link) => {
              const Icon = link.icon;

              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="group rounded border border-cyan-neon/15 bg-white/[0.04] p-5 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-neon/45 hover:bg-cyan-neon/[0.07] hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                  variants={fadeUp}
                >
                  <span className="flex items-center gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded border border-cyan-neon/30 bg-cyan-neon/10 text-cyan-neon">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-slate-400">
                        {link.label}
                      </span>
                      <span className="break-all font-mono text-sm text-white transition group-hover:text-cyan-neon sm:text-base">
                        {link.value}
                      </span>
                    </span>
                  </span>
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
