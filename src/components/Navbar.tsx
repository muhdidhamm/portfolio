import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { navigationItems } from '../data/navigation';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cyan-neon/15 bg-surface/80 backdrop-blur-xl">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <a
          href="#home"
          className="group inline-flex items-center gap-3 font-mono text-sm font-bold uppercase tracking-[0.18em] text-white"
          onClick={closeMenu}
        >
          <span className="h-3 w-3 rounded-full bg-cyan-neon shadow-glow" />
          <span className="transition-colors group-hover:text-cyan-neon">Muhammad Idham</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-neon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon"
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded border border-cyan-neon/30 text-cyan-neon transition hover:bg-cyan-neon/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-neon md:hidden"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      {isOpen ? (
        <div className="border-t border-cyan-neon/15 bg-surface-soft/95 px-4 py-3 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded px-3 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-cyan-neon focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-neon"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
