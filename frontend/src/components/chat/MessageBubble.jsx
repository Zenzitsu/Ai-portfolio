import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Bot, Check, Copy, User } from 'lucide-react';

function useSmoothStreamText(targetText, isStreaming, disabled) {
  const [displayed, setDisplayed] = useState(() => (isStreaming ? '' : targetText));
  const displayedLenRef = useRef(isStreaming ? 0 : targetText.length);
  const wasStreamingRef = useRef(isStreaming);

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
  const [copied, setCopied] = useState(false);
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

  const handleCopy = async () => {
    if (!rawContent) return;
    try {
      await navigator.clipboard.writeText(rawContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className={`group flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
          isUser ? 'bg-[#0B0B0B] text-white' : 'bg-brand-orange text-white'
        }`}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>

      <div
        className={`relative max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[78%] ${
          isUser
            ? 'rounded-tr-sm bg-[#0B0B0B] text-white'
            : 'rounded-tl-sm border border-[#E5E5E0] bg-white text-[#0B0B0B] shadow-[0_2px_10px_rgba(11,11,11,0.03)]'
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
          <div>
            <div className="chat-stream-content max-w-none text-[#0B0B0B] [&_a]:text-brand-orange [&_a]:underline [&_code]:rounded [&_code]:bg-[#F5F5F3] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_li]:my-0.5 [&_ol]:my-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0 [&_p]:my-1.5 [&_strong]:font-semibold [&_ul]:my-1.5 [&_ul]:list-disc [&_ul]:pl-5">
              <ReactMarkdown>{displayed}</ReactMarkdown>
              {isTyping && (
                <span
                  aria-hidden="true"
                  className="animate-cursor-blink ml-1 inline-block h-4 w-[7px] translate-y-[2px] rounded-[2px] bg-brand-orange"
                />
              )}
            </div>

            {!isTyping && rawContent && (
              <div className="mt-2 flex justify-end border-t border-[#F5F5F3] pt-1.5 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy response"
                  className="inline-flex items-center gap-1 rounded-pill px-2 py-0.5 font-mono text-[10px] text-brand-muted transition hover:bg-[#F5F5F3] hover:text-[#0B0B0B]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-brand-orange" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
