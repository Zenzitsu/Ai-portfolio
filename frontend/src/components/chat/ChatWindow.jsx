import { useCallback, useEffect, useRef } from 'react';
import { AlertCircle, Bot, RotateCcw } from 'lucide-react';
import { profile } from '../../data/portfolio';
import MessageBubble from './MessageBubble';
import SuggestedQuestions from './SuggestedQuestions';

export default function ChatWindow({
  messages,
  isStreaming,
  error,
  onRetry,
  onSelectSuggestion,
  expanded = false,
}) {
  const scrollRef = useRef(null);
  const autoScrollRef = useRef(true);
  const prevCountRef = useRef(messages.length);

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (!el || !autoScrollRef.current) return;
    // Only scroll when content exceeds the visible box (no space below)
    if (el.scrollHeight > el.clientHeight) {
      el.scrollTop = el.scrollHeight;
    }
  }, []);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    autoScrollRef.current = distanceFromBottom <= 40;
  };

  useEffect(() => {
    // Re-enable auto-scroll whenever a new message is added
    if (messages.length > prevCountRef.current) {
      autoScrollRef.current = true;
    }
    prevCountRef.current = messages.length;
    scrollToBottom();
  }, [messages.length, isStreaming, error, scrollToBottom]);

  return (
    <div
      ref={scrollRef}
      onScroll={handleScroll}
      data-lenis-prevent={expanded ? true : undefined}
      className={`chat-scroll flex flex-col gap-4 bg-[#F5F5F3]/75 p-4 sm:p-6 ${
        expanded
          ? 'min-h-[320px] flex-1 overflow-y-auto overscroll-y-contain'
          : 'h-[380px] overflow-y-auto sm:h-[430px]'
      }`}
    >
      {messages.length === 0 ? (
        <div className="my-auto flex flex-col items-center justify-center py-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B0B0B] text-white shadow-soft">
            <Bot className="h-6 w-6 text-brand-orange" />
          </div>
          <h3 className="mt-4 font-display text-xl font-extrabold text-[#0B0B0B]">
            Ask anything about {profile.name.split(' ')[0]}
          </h3>
          <p className="mt-1.5 max-w-md text-xs leading-relaxed text-brand-muted">
            I answer recruiters&apos; questions strictly from verified portfolio data — skills,
            internships, projects, academics, and achievements.
          </p>

          <div className="mt-6 flex max-w-xl justify-center">
            <SuggestedQuestions onSelect={onSelectSuggestion} disabled={isStreaming} />
          </div>
        </div>
      ) : (
        messages.map((msg, idx) => {
          const isLastAssistant =
            isStreaming && idx === messages.length - 1 && msg.role === 'assistant';
          const isLatestMessage = idx === messages.length - 1;
          return (
            <MessageBubble
              key={idx}
              message={msg}
              isStreaming={isLastAssistant}
              onTextTick={isLatestMessage ? scrollToBottom : undefined}
            />
          );
        })
      )}

      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1 rounded-pill bg-red-700 px-3 py-1.5 font-semibold text-white transition hover:bg-red-800"
          >
            <RotateCcw className="h-3 w-3" />
            Retry
          </button>
        </div>
      )}
    </div>
  );
}
