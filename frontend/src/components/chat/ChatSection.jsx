import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { Maximize2, Minimize2, RefreshCw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { profile } from '../../data/portfolio';
import { useAudioLevel } from '../../hooks/useAudioLevel';
import { useChatStream } from '../../hooks/useChatStream';
import { useSpeechToText } from '../../hooks/useSpeechToText';
import { useTextToSpeech } from '../../hooks/useTextToSpeech';
import Pill from '../ui/Pill';
import Reveal from '../ui/Reveal';
import ChatInput from './ChatInput';
import ChatWindow from './ChatWindow';
import SuggestedQuestions from './SuggestedQuestions';
import VoiceOrb from './VoiceOrb';

export default function ChatSection() {
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showLauncher, setShowLauncher] = useState(false);

  const inlineInputRef = useRef(null);
  const detachedInputRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setShowLauncher(latest > 560);
  });

  const {
    isSupported: ttsSupported,
    ttsEnabled,
    setTtsEnabled,
    isSpeaking,
    speak,
    stopSpeaking,
  } = useTextToSpeech();

  const {
    messages,
    isStreaming,
    error,
    sendMessage,
    stopStreaming,
    clearChat,
    retryLast,
  } = useChatStream({
    onComplete: (text) => {
      if (ttsEnabled) speak(text);
    },
  });

  const enterFocusMode = useCallback(() => {
    setIsFocused(true);
  }, []);

  const exitFocusMode = useCallback(() => {
    setIsFocused(false);
  }, []);

  const handleSend = useCallback(
    (text) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      enterFocusMode();
      stopSpeaking();
      setInput('');
      sendMessage(trimmed);
    },
    [enterFocusMode, sendMessage, stopSpeaking]
  );

  const {
    isSupported: micSupported,
    isListening,
    error: micError,
    startListening,
    stopListening,
  } = useSpeechToText({
    onInterim: (liveText) => setInput(liveText),
    onFinal: (finalText) => handleSend(finalText),
  });

  const audioLevel = useAudioLevel(isListening);

  const voiceState = isListening
    ? 'listening'
    : isStreaming
    ? 'thinking'
    : isSpeaking
    ? 'speaking'
    : 'idle';

  const handleToggleMic = () => {
    enterFocusMode();
    if (isListening) {
      stopListening();
    } else {
      stopSpeaking();
      startListening();
    }
  };

  // Lock page & Lenis scroll and autofocus input when detached focus card opens
  useEffect(() => {
    if (!isFocused) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    window.__lenis?.stop();

    const focusTimer = setTimeout(() => {
      detachedInputRef.current?.focus({ preventScroll: true });
    }, 90);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        exitFocusMode();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.__lenis?.start();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFocused, exitFocusMode]);

  const handleInlineInteraction = (e) => {
    if (e.target instanceof Element && e.target.closest('[data-exit-focus]')) {
      return;
    }
    enterFocusMode();
  };

  const renderCardContents = (detached) => (
    <>
      {/* Top Bar with Voice Orb + Controls */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 bg-[#0B0B0B] px-5 py-4 text-white sm:px-6">
        <div className="flex items-center gap-3">
          <VoiceOrb voiceState={voiceState} audioLevel={audioLevel} />
          {detached && (
            <span className="hidden items-center gap-1.5 rounded-pill border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/75 md:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
              Focus Mode
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {ttsSupported && (
            <button
              type="button"
              onClick={() => setTtsEnabled((v) => !v)}
              aria-label={ttsEnabled ? 'Disable voice replies' : 'Enable voice replies'}
              className={`inline-flex items-center gap-1.5 rounded-pill border px-3 py-1.5 text-xs font-medium transition ${
                ttsEnabled
                  ? 'border-brand-orange bg-brand-orange text-white'
                  : 'border-white/15 bg-white/5 text-white/80 hover:bg-white/15'
              }`}
            >
              {ttsEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {ttsEnabled ? 'Voice On' : 'Voice Off'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              clearChat();
            }}
            className="inline-flex items-center gap-1.5 rounded-pill border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85 transition hover:bg-white/15"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            New Chat
          </button>

          {detached ? (
            <button
              type="button"
              data-exit-focus
              onClick={(e) => {
                e.stopPropagation();
                exitFocusMode();
              }}
              aria-label="Minimize chat card"
              className="inline-flex items-center gap-1.5 rounded-pill border border-brand-orange/60 bg-brand-orange px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-orangeDeep"
            >
              <Minimize2 className="h-3.5 w-3.5" />
              <span>Done</span>
              <kbd className="hidden rounded bg-black/25 px-1.5 py-0.5 font-mono text-[10px] sm:inline">
                ESC
              </kbd>
            </button>
          ) : (
            <button
              type="button"
              onClick={enterFocusMode}
              aria-label="Open chatbot in focus mode"
              className="inline-flex items-center gap-1.5 rounded-pill border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85 transition hover:border-brand-orange hover:text-white"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Focus</span>
            </button>
          )}
        </div>
      </div>

      {/* Conversation Stream */}
      <ChatWindow
        messages={messages}
        isStreaming={isStreaming}
        error={error || micError}
        onRetry={retryLast}
        onSelectSuggestion={handleSend}
        expanded={detached}
      />

      {/* Quick Chips + Input Bar */}
      <div className="shrink-0 border-t border-[#E5E5E0] bg-[#F5F5F3]/60 p-4 sm:p-5">
        {messages.length > 0 && (
          <div className="mb-3">
            <SuggestedQuestions onSelect={handleSend} disabled={isStreaming} />
          </div>
        )}

        <ChatInput
          value={input}
          onChange={setInput}
          onSend={handleSend}
          onStop={stopStreaming}
          isStreaming={isStreaming}
          isListening={isListening}
          micSupported={micSupported}
          onToggleMic={handleToggleMic}
          textareaRef={detached ? detachedInputRef : inlineInputRef}
        />

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-brand-muted">
          <span>
            {detached
              ? 'Press Enter to send · Shift+Enter for new line · Esc to exit'
              : micSupported
              ? 'Click anywhere on card to focus · Voice + live transcript enabled'
              : 'Click anywhere on card to focus · Text chat active'}
          </span>
          <span className="font-mono">No login · Session saved locally</span>
        </div>
      </div>
    </>
  );

  return (
    <section id="ask-ai" className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Pill>RECRUITER ASSISTANT</Pill>
              <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#0B0B0B] sm:text-5xl lg:text-6xl">
                ASK MY AI
              </h2>
            </div>
            <p className="max-w-md text-sm text-brand-muted">
              Type or speak to ask about {profile.name.split(' ')[0]}&apos;s education, internships,
              tech stack, and projects. Interacting detaches the assistant into a distraction-free
              card.
            </p>
          </div>
        </Reveal>

        {/* Embedded Inline Card (recedes smoothly with depth when Focus Card is open) */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scale: isFocused ? 0.975 : 1,
                  opacity: isFocused ? 0.25 : 1,
                }
          }
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          onClick={handleInlineInteraction}
          className="mt-10 cursor-pointer overflow-hidden rounded-[22px] border border-[#E5E5E0] bg-white shadow-card transition-shadow duration-300 hover:shadow-[0_24px_60px_-12px_rgba(11,11,11,0.18)]"
        >
          {renderCardContents(false)}
        </motion.div>
      </div>

      {/* Detached Focus Card Modal + Frosted Backdrop */}
      <AnimatePresence>
        {isFocused && (
          <motion.div
            key="chat-focus-overlay"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={exitFocusMode}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Ask My AI Focus Mode"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0B0B0B]/60 p-3 backdrop-blur-xl sm:p-6"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 26 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 18 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.85 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="flex h-[min(86vh,740px)] w-full max-w-4xl flex-col overflow-hidden rounded-[26px] border border-white/20 bg-white shadow-[0_32px_100px_-12px_rgba(0,0,0,0.68)] ring-1 ring-black/10"
            >
              {renderCardContents(true)}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Quick-Launch Pill (appears after scrolling past Hero) */}
      <AnimatePresence>
        {showLauncher && !isFocused && (
          <motion.button
            type="button"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 340, damping: 26 }}
            onClick={enterFocusMode}
            aria-label="Open Ask My AI assistant"
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-pill border border-white/15 bg-[#0B0B0B] px-4 py-3 text-xs font-semibold text-white shadow-[0_14px_35px_rgba(11,11,11,0.35)] transition hover:-translate-y-0.5 hover:bg-brand-orange sm:bottom-7 sm:right-7"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-orange opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-orange" />
            </span>
            <Sparkles className="h-3.5 w-3.5 text-brand-orange" />
            <span>Ask My AI</span>
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
}
