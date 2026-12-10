import { useCallback, useState } from 'react';
import { RefreshCw, Volume2, VolumeX } from 'lucide-react';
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

  const handleSend = useCallback(
    (text) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      stopSpeaking();
      setInput('');
      sendMessage(trimmed);
    },
    [sendMessage, stopSpeaking]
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
    if (isListening) {
      stopListening();
    } else {
      stopSpeaking();
      startListening();
    }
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
              tech stack, and projects. Answers stream live.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 overflow-hidden rounded-[22px] border border-[#E5E5E0] bg-white shadow-card">
            {/* Top Bar with Voice Orb + Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#0B0B0B] px-5 py-4 text-white sm:px-6">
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
              </div>
            </div>

            {/* Conversation Stream */}
            <ChatWindow
              messages={messages}
              isStreaming={isStreaming}
              error={error || micError}
              onRetry={retryLast}
              onSelectSuggestion={handleSend}
            />

            {/* Quick Chips + Input Bar */}
            <div className="border-t border-[#E5E5E0] bg-[#F5F5F3]/50 p-4 sm:p-5">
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
                  {micSupported
                    ? 'Voice input + live transcript enabled'
                    : 'Voice input is unavailable in this browser — text chat is active'}
                </span>
                <span className="font-mono">No login · Session saved locally</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
