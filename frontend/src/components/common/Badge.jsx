export const Badge = ({ children, variant = "primary", className = "" }) => {
  const variants = {
    primary: "bg-[var(--accent-violet)]/15 text-[var(--accent-light)] border border-[var(--accent-violet)]/30",
    secondary: "bg-white/10 text-[var(--text-secondary)] border border-[var(--surface-border)]",
    success: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30",
    gradient: "bg-gradient-to-r from-violet-600/30 to-purple-600/30 text-purple-200 border border-purple-400/30"
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium tracking-wide transition-all ${variants[variant] || variants.primary} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
