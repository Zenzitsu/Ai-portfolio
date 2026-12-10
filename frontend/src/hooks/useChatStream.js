import { useCallback, useEffect, useRef, useState } from 'react';
import { API_URL, getChatEndpoint } from '../services/api';

const STORAGE_KEY = 'ask_my_ai_history_v1';

function loadStoredMessages() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useChatStream({ onComplete } = {}) {
  const [messages, setMessages] = useState(loadStoredMessages);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);
  const lastUserPromptRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  const stopStreaming = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setIsStreaming(false);
  }, []);

  const clearChat = useCallback(() => {
    stopStreaming();
    setMessages([]);
    setError(null);
    lastUserPromptRef.current = null;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, [stopStreaming]);

  const sendMessage = useCallback(
    async (rawText) => {
      const content = rawText.trim();
      if (!content || isStreaming) return;

      setError(null);
      lastUserPromptRef.current = content;

      const userMsg = { role: 'user', content: content.slice(0, 500) };
      const historyForApi = [...messages, userMsg].slice(-10);

      setMessages((prev) => [...prev, userMsg, { role: 'assistant', content: '' }]);
      setIsStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;
      let accumulated = '';

      try {
        const res = await fetch(getChatEndpoint(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: historyForApi }),
          signal: controller.signal,
        });

        if (!res.ok) {
          let detail = `Request failed (${res.status})`;
          try {
            const errJson = await res.json();
            if (errJson?.detail) detail = errJson.detail;
          } catch {
            // Keep default detail
          }
          throw new Error(detail);
        }

        if (!res.body) {
          throw new Error('Streaming is not supported by this response.');
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split('\n\n');
          buffer = events.pop() || '';

          for (const evt of events) {
            const lines = evt.split('\n');
            for (const line of lines) {
              if (!line.startsWith('data: ')) continue;
              const payload = line.slice(6).trim();
              if (!payload) continue;

              const data = JSON.parse(payload);
              if (data.token) {
                accumulated += data.token;
                setMessages((prev) => {
                  const next = [...prev];
                  const lastIdx = next.length - 1;
                  if (lastIdx >= 0 && next[lastIdx].role === 'assistant') {
                    next[lastIdx] = { ...next[lastIdx], content: accumulated };
                  }
                  return next;
                });
              }
              if (data.error) {
                throw new Error(data.error);
              }
              if (data.done) {
                break;
              }
            }
          }
        }

        if (accumulated && onComplete) {
          onComplete(accumulated);
        }
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        const isLocalBackend = API_URL.includes('localhost') || API_URL.includes('127.0.0.1');
        const friendly =
          err.message === 'Failed to fetch'
            ? isLocalBackend
              ? `Cannot reach the AI server at ${API_URL}. Start the FastAPI backend locally or configure VITE_API_URL.`
              : `Cannot reach the AI server (${API_URL}). It may still be waking up on Render or blocking CORS—please wait a few seconds and retry.`
            : err.message || 'Something went wrong. Please try again.';
        setError(friendly);
        // Remove empty assistant placeholder if nothing streamed yet
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last && last.role === 'assistant' && !last.content) {
            return prev.slice(0, -1);
          }
          return prev;
        });
      } finally {
        abortRef.current = null;
        setIsStreaming(false);
      }
    },
    [isStreaming, messages, onComplete]
  );

  const retryLast = useCallback(() => {
    if (!lastUserPromptRef.current || isStreaming) return;
    // Remove last user message before re-sending so we don't duplicate it
    setMessages((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.role === 'user' && last.content === lastUserPromptRef.current) {
        return prev.slice(0, -1);
      }
      return prev;
    });
    setTimeout(() => {
      if (lastUserPromptRef.current) {
        sendMessage(lastUserPromptRef.current);
      }
    }, 0);
  }, [isStreaming, sendMessage]);

  return {
    messages,
    isStreaming,
    error,
    sendMessage,
    stopStreaming,
    clearChat,
    retryLast,
  };
}
