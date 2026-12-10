import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Maximize2, Minimize2, RefreshCw, Volume2, VolumeX } from 'lucide-react';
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
  const [slotHeight, setSlotHeight] = useState(null);
  const slotRef = useRef(null);
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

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
    if (!isFocused && cardRef.current) {
      setSlotHeight(cardRef.current.offsetHeight);
    }
    setIsFocused(true);
  }, [isFocused]);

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

  // Lock page & Lenis scroll while chatbot card is detached
  useEffect(() => {
    if (!isFocused) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    window.__lenis?.stop();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        exitFocusMode();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.__lenis?.start();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFocused, exitFocusMode]);

  const handleCardInteraction = (e) => {
    if (e.target instanceof Element && e.target.closest('[data-exit-focus]')) {
      return;
    }
    enterFocusMode();
  };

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
              tech stack, and projects. Click the chat card to open focus mode.
            </p>
          </div>
        </Reveal>

        {/* Slot preserves page layout height while card is detached */}
        <div
          ref={slotRef}
          style={isFocused && slotHeight ? { minHeight: slotHeight } : undefined}
          className="mt-10"
        >
          {/* Blurred Backdrop */}
          <AnimatePresence>
            {isFocused && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={exitFocusMode}
                data-lenis-prevent
                aria-hidden="true"
                className="fixed inset-0 z-[70] bg-[#0B0B0B]/60 backdrop-blur-md"
              />
            )}
          </AnimatePresence>

          {/* Chatbot Card (detaches to centered floating card on interaction) */}
          <div
            ref={cardRef}
            data-lenis-prevent
            onPointerDown={handleCardInteraction}
            onFocusCapture={handleCardInteraction}
            className={
              isFocused
                ? 'fixed inset-0 z-[80] m-auto flex h-[min(86vh,720px)] w-[calc(100%-1.5rem)] max-w-4xl flex-col overflow-hidden rounded-[24px] border border-white/15 bg-white shadow-[0_32px_90px_rgba(11,11,11,0.5)] transition-shadow duration-300'
                : 'relative overflow-hidden rounded-[22px] border border-[#E5E5E0] bg-white shadow-card transition-shadow duration-300 hover:shadow-[0_24px_60px_-12px_rgba(11,11,11,0.18)]'
            }
          >
            {/* Top Bar with Voice Orb + Controls */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 bg-[#0B0B0B] px-5 py-4 text-white sm:px-6">
              <VoiceOrb voiceState={voiceState} audioLevel={audioLevel} />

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

                {isFocused ? (
                  <button
                    type="button"
                    data-exit-focus
                    onClick={(e) => {
                      e.stopPropagation();
                      exitFocusMode();
                    }}
                    aria-label="Minimize chat card"
                    className="inline-flex items-center gap-1.5 rounded-pill border border-brand-orange/60 bg-brand-orange px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-orangeDeep"
                  >
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span>Done</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={enterFocusMode}
                    aria-label="Focus chat card"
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
              expanded={isFocused}
            />

            {/* Quick Chips + Input Bar */}
            <div className="shrink-0 border-t border-[#E5E5E0] bg-[#F5F5F3]/50 p-4 sm:p-5">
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
              />

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-brand-muted">
                <span>
                  {isFocused
                    ? 'Focus mode · Press Esc or click outside to return to page'
                    : micSupported
                    ? 'Voice input + live transcript enabled'
                    : 'Voice input is unavailable in this browser — text chat is active'}
                </span>
                <span className="font-mono">No login · Session saved locally</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
