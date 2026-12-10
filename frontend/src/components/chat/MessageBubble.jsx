import { motion, useReducedMotion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Bot, User } from 'lucide-react';

export default function MessageBubble({ message, isStreaming }) {
  const prefersReducedMotion = useReducedMotion();
  const isUser = message.role === 'user';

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
          <p className="whitespace-pre-wrap">{message.content}</p>
        ) : (
          <div className="max-w-none text-[#0B0B0B] [&_a]:text-brand-orange [&_a]:underline [&_code]:rounded [&_code]:bg-[#F5F5F3] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_li]:my-0.5 [&_ol]:my-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0 [&_p]:my-1.5 [&_strong]:font-semibold [&_ul]:my-1.5 [&_ul]:list-disc [&_ul]:pl-5">
            <ReactMarkdown>{message.content || ''}</ReactMarkdown>
            {isStreaming && (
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
