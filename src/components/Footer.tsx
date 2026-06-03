export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-cyan-neon/15 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {currentYear} Muhammad Idham. All rights reserved.</p>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-neon">
          Built for Vercel // Static React
        </p>
      </div>
    </footer>
  );
}
