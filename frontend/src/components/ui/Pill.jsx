import { Sparkles } from 'lucide-react';

export default function Pill({ children, variant = 'light', className = '' }) {
  const styles =
    variant === 'dark'
      ? 'bg-[#181818] text-white border-white/10'
      : 'bg-white text-[#0B0B0B] border-[#E5E5E0]';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-pill border px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] shadow-sm ${styles} ${className}`}
    >
      <Sparkles className="h-3 w-3 text-brand-orange" aria-hidden="true" />
      {children}
    </span>
  );
}
