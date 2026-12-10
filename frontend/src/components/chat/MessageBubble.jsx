import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Bot, User } from 'lucide-react';

function useSmoothStreamText(targetText, isStreaming, disabled, onTick) {
  const [displayed, setDisplayed] = useState(() => (isStreaming ? '' : targetText));
  const displayedLenRef = useRef(isStreaming ? 0 : targetText.length);
  const wasStreamingRef = useRef(isStreaming);
  const onTickRef = useRef(onTick);
  onTickRef.current = onTick;

  useEffect(() => {
    if (disabled) {
      displayedLenRef.current = targetText.length;
      setDisplayed(targetText);
      return;
    }

    // Historical messages restored from localStorage appear immediately
    if (!isStreaming && !wasStreamingRef.current) {
      displayedLenRef.current = targetText.length;
      setDisplayed(targetText);
      return;
    }

    if (isStreaming) {
      wasStreamingRef.current = true;
    }

    // Reset if message cleared
    if (targetText.length < displayedLenRef.current) {
      displayedLenRef.current = targetText.length;
      setDisplayed(targetText);
      return;
    }

    if (displayedLenRef.current >= targetText.length) {
      if (!isStreaming) {
        wasStreamingRef.current = false;
      }
      return;
    }

    let rafId;
    let lastTime = performance.now();
    let carry = 0;

    const step = (now) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      const remaining = targetText.length - displayedLenRef.current;
      if (remaining <= 0) {
        if (!isStreaming) {
          wasStreamingRef.current = false;
        }
        return;
      }

      // Calm Gemini-like reading pace (~50 chars/sec), gently faster only for long backlogs
      const charsPerSecond = remaining > 350 ? 95 : remaining > 180 ? 70 : 48;
      carry += (dt / 1000) * charsPerSecond;

      if (carry >= 1) {
        const advance = Math.min(remaining, Math.floor(carry));
        carry -= advance;
        const nextLen = displayedLenRef.current + advance;
        displayedLenRef.current = nextLen;
        setDisplayed(targetText.slice(0, nextLen));
      }

      if (displayedLenRef.current < targetText.length) {
        rafId = requestAnimationFrame(step);
      } else if (!isStreaming) {
        wasStreamingRef.current = false;
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [targetText, isStreaming, disabled]);

  const isTyping = !disabled && (isStreaming || displayed.length < targetText.length);
  return { displayed, isTyping };
}

export default function MessageBubble({ message, isStreaming, onTextTick }) {
  const prefersReducedMotion = useReducedMotion();
  const isUser = message.role === 'user';
  const rawContent = message.content || '';

  const { displayed, isTyping } = useSmoothStreamText(
    rawContent,
    isStreaming,
    isUser || Boolean(prefersReducedMotion)
  );

  useEffect(() => {
    if (onTextTick && (isTyping || displayed)) {
      onTextTick();
    }
  }, [displayed, isTyping, onTextTick]);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
          isUser ? 'bg-[#0B0B0B] text-white' : 'bg-brand-orange text-white'
        }`}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>

      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[78%] ${
          isUser
            ? 'rounded-tr-sm bg-[#0B0B0B] text-white'
            : 'rounded-tl-sm border border-[#E5E5E0] bg-white text-[#0B0B0B]'
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{rawContent}</p>
        ) : isStreaming && !displayed ? (
          <div className="flex items-center gap-1.5 py-1" aria-label="AI is thinking">
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                animate={
                  prefersReducedMotion
                    ? { opacity: 0.6 }
                    : { y: [0, -4, 0], opacity: [0.4, 1, 0.4] }
                }
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: dot * 0.15,
                  ease: 'easeInOut',
                }}
                className="h-2 w-2 rounded-full bg-brand-orange"
              />
            ))}
          </div>
        ) : (
          <div className="chat-stream-content max-w-none text-[#0B0B0B] [&_a]:text-brand-orange [&_a]:underline [&_code]:rounded [&_code]:bg-[#F5F5F3] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_li]:my-0.5 [&_ol]:my-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0 [&_p]:my-1.5 [&_strong]:font-semibold [&_ul]:my-1.5 [&_ul]:list-disc [&_ul]:pl-5">
            <ReactMarkdown>{displayed}</ReactMarkdown>
            {isTyping && (
              <span
                aria-hidden="true"
                className="animate-cursor-blink ml-1 inline-block h-4 w-[7px] translate-y-[2px] rounded-[2px] bg-brand-orange"
              />
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
