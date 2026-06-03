export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-surface"
    >
      <div className="absolute inset-0 bg-cyber-grid bg-[length:48px_48px] opacity-70" />
      <div className="absolute inset-0 bg-scan-line bg-[length:100%_4px] opacity-[0.08]" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cyan-neon/10 via-blue-electric/5 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-purple-neon/10 via-magenta-neon/5 to-transparent" />
      <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-cyan-neon/5 to-transparent" />
      <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-magenta-neon/5 to-transparent" />
    </div>
  );
}
