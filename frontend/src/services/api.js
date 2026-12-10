export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '');

export function getChatEndpoint() {
  return `${API_URL}/api/chat`;
}

export function getHealthEndpoint() {
  return `${API_URL}/health`;
}
