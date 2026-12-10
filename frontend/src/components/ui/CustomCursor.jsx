import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [hoverType, setHoverType] = useState('default'); // 'default' | 'pointer' | 'text' | 'label'
  const [label, setLabel] = useState('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.2 });

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.45 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)');
    if (!finePointer.matches) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target instanceof Element ? e.target : null;
      if (!target) {
        setHoverType('default');
        setLabel('');
        return;
      }

      const labeledEl = target.closest('[data-cursor]');
      if (labeledEl) {
        setHoverType('label');
        setLabel(labeledEl.getAttribute('data-cursor') || 'VIEW');
        return;
      }

      if (target.closest('textarea, input[type="text"], input[type="email"]')) {
        setHoverType('text');
        setLabel('');
        return;
      }

      if (target.closest('a, button, [role="button"]')) {
        setHoverType('pointer');
        setLabel('');
        return;
      }

      setHoverType('default');
      setLabel('');
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [mouseX, mouseY, prefersReducedMotion]);

  if (!enabled || prefersReducedMotion) return null;

  const isLabel = hoverType === 'label';
  const isPointer = hoverType === 'pointer';
  const isText = hoverType === 'text';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Trailing Outer Ring / Label Bubble */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isLabel ? 76 : isPointer ? 48 : isText ? 26 : 34,
          height: isLabel ? 76 : isPointer ? 48 : isText ? 26 : 34,
          scale: pressed ? 0.84 : 1,
          backgroundColor: isLabel
            ? '#0B0B0B'
            : isPointer
            ? 'rgba(242, 92, 36, 0.16)'
            : 'rgba(11, 11, 11, 0)',
          borderColor: isLabel
            ? '#F25C24'
            : isPointer
            ? '#F25C24'
            : 'rgba(255, 255, 255, 0.85)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border-[1.5px] shadow-[0_0_0_1px_rgba(11,11,11,0.35)]"
      >
        {isLabel && (
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-mono text-[10px] font-bold uppercase tracking-wider text-white"
          >
            {label}
          </motion.span>
        )}
      </motion.div>

      {/* Inner Precision Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isText ? 2 : isLabel ? 0 : isPointer ? 6 : 8,
          height: isText ? 18 : isLabel ? 0 : isPointer ? 6 : 8,
          opacity: isLabel ? 0 : 1,
          scale: pressed ? 1.35 : 1,
          backgroundColor: isPointer ? '#F25C24' : '#0B0B0B',
        }}
        transition={{ duration: 0.15 }}
        className="fixed left-0 top-0 rounded-full ring-2 ring-white"
      />
    </div>
  );
}
