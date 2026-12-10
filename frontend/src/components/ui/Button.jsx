import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function Button({
  children,
  href,
  onClick,
  variant = 'dark',
  className = '',
  type = 'button',
  ...props
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
    setPos({ x, y });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const variants = {
    dark: 'bg-[#0B0B0B] text-white hover:bg-[#1E1E1E]',
    orange: 'bg-brand-orange text-white hover:bg-brand-orangeDeep',
    light: 'bg-white text-[#0B0B0B] border border-[#E5E5E0] hover:border-[#0B0B0B]',
    ghost: 'bg-transparent text-[#0B0B0B] hover:bg-black/5',
  };

  const baseClass = `group inline-flex items-center justify-center gap-2 rounded-pill px-5 py-3 text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={reset}
        animate={prefersReducedMotion ? undefined : { x: pos.x, y: pos.y }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        className={baseClass}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={prefersReducedMotion ? undefined : { x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      className={baseClass}
      {...props}
    >
      {children}
    </motion.button>
  );
}
