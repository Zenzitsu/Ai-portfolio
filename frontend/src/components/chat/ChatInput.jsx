import { useEffect } from 'react';
import { Mic, MicOff, Send, Square } from 'lucide-react';

export default function ChatInput({
  value,
  onChange,
  onSend,
  onStop,
  isStreaming,
  isListening,
  micSupported,
  onToggleMic,
  textareaRef,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim() || isStreaming) return;
    onSend(value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  // Auto-grow textarea smoothly up to 112px
  useEffect(() => {
    const el = textareaRef?.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(112, Math.max(40, el.scrollHeight))}px`;
  }, [value, textareaRef]);

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-end gap-2 rounded-2xl border border-[#E5E5E0] bg-white p-2 shadow-sm transition-colors focus-within:border-[#0B0B0B]"
    >
      <button
        type="button"
        onClick={onToggleMic}
        disabled={!micSupported || isStreaming}
        title={
          micSupported
            ? isListening
              ? 'Stop voice input'
              : 'Speak your question'
            : 'Voice input requires Chrome, Edge, or Safari'
        }
        aria-label={isListening ? 'Stop listening' : 'Start voice input'}
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
          !micSupported
            ? 'cursor-not-allowed bg-[#F5F5F3] text-[#0B0B0B]/30'
            : isListening
            ? 'animate-pulse bg-brand-orange text-white'
            : 'bg-[#F5F5F3] text-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-white'
        }`}
      >
        {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
      </button>

      <textarea
        ref={textareaRef}
        rows={1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        maxLength={500}
        placeholder={
          isListening
            ? 'Listening… speak now'
            : 'Ask about projects, skills, internships, or CGPA…'
        }
        className="max-h-28 min-h-[40px] flex-1 resize-none bg-transparent px-2 py-2 text-sm text-[#0B0B0B] placeholder:text-brand-muted focus:outline-none"
      />

      {value.length >= 350 && (
        <span className="hidden self-center px-1 font-mono text-[10px] text-brand-muted sm:inline">
          {value.length}/500
        </span>
      )}

      {isStreaming ? (
        <button
          type="button"
          onClick={onStop}
          aria-label="Stop generating"
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#0B0B0B] px-4 text-xs font-semibold text-white transition hover:bg-brand-orange"
        >
          <Square className="h-3.5 w-3.5 fill-current" />
          Stop
        </button>
      ) : (
        <button
          type="submit"
          disabled={!value.trim()}
          aria-label="Send message"
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-brand-orange px-4 text-xs font-semibold text-white transition hover:bg-brand-orangeDeep disabled:cursor-not-allowed disabled:bg-[#E5E5E0] disabled:text-brand-muted"
        >
          <Send className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Send</span>
        </button>
      )}
    </form>
  );
}
