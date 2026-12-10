import { motion, useReducedMotion } from 'framer-motion';

const STATE_LABELS = {
  idle: 'AI Ready',
  listening: 'Listening…',
  thinking: 'Thinking…',
  speaking: 'Speaking…',
};

export default function VoiceOrb({ voiceState = 'idle', audioLevel = 0 }) {
  const prefersReducedMotion = useReducedMotion();
  const scale =
    voiceState === 'listening'
      ? 1 + audioLevel * 0.45
      : voiceState === 'thinking'
      ? 1.08
      : voiceState === 'speaking'
      ? 1.12
      : 1;

  const isActive = voiceState !== 'idle';

  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-10 w-10 items-center justify-center">
        {/* Outer reactive ring */}
        <motion.span
          animate={
            prefersReducedMotion
              ? { scale: 1 }
              : isActive
              ? {
                  scale: [1, scale + 0.18, 1],
                  opacity: [0.55, 0.2, 0.55],
                }
              : { scale: 1, opacity: 0.2 }
          }
          transition={
            isActive
              ? { duration: voiceState === 'listening' ? 0.25 : 1.3, repeat: Infinity }
              : { duration: 0.3 }
          }
          className="absolute inset-0 rounded-full bg-brand-orange"
        />

        {/* Core orb */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { scale }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className={`relative flex h-7 w-7 items-center justify-center rounded-full shadow-sm ${
            isActive ? 'bg-brand-orange' : 'bg-white/15'
          }`}
        >
          {/* Mini equalizer bars */}
          <div className="flex items-center gap-[2px]">
            {[0.55, 1, 0.7].map((mult, i) => (
              <motion.span
                key={i}
                animate={
                  prefersReducedMotion
                    ? { height: 6 }
                    : voiceState === 'listening'
                    ? { height: Math.max(4, Math.min(16, 4 + audioLevel * 14 * mult)) }
                    : voiceState === 'thinking' || voiceState === 'speaking'
                    ? { height: [5, 13 * mult, 5] }
                    : { height: 5 }
                }
                transition={
                  voiceState === 'thinking' || voiceState === 'speaking'
                    ? { duration: 0.65, delay: i * 0.12, repeat: Infinity }
                    : { duration: 0.08 }
                }
                className="w-[2px] rounded-full bg-white"
              />
            ))}
          </div>
        </motion.div>
      </div>

      <div>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
          {STATE_LABELS[voiceState] || 'AI Ready'}
        </p>
        <p className="text-[11px] text-white/55">
          {voiceState === 'listening'
            ? 'Speak clearly, sends automatically'
            : voiceState === 'thinking'
            ? 'Streaming from Groq Llama'
            : voiceState === 'speaking'
            ? 'Reading answer aloud'
            : 'Type or tap mic to ask'}
        </p>
      </div>
    </div>
  );
}
