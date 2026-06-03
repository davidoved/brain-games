import { useState, useCallback } from 'react';
import { apiRequest } from './useApi.js';

export function useCoach() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = useCallback(async (content) => {
    const userMsg = { role: 'user', content, timestamp: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const result = await apiRequest('/coach/chat', {
        method: 'POST',
        body: JSON.stringify({ messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })) }),
      });

      if (result.success) {
        const assistantMsg = {
          role: 'assistant',
          content: result.data.message,
          type: result.data.type || 'feedback',
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, assistantMsg]);
      }
    } catch (err) {
      console.error('Coach error:', err);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'מצטער, לא הצלחתי לעבד את הבקשה. נסה שוב.', type: 'error', timestamp: Date.now() },
      ]);
    } finally {
      setLoading(false);
    }
  }, [messages]);

  const getInsight = useCallback(async (period = 'weekly') => {
    try {
      const result = await apiRequest('/coach/insight', {
        method: 'POST',
        body: JSON.stringify({ period, game_results: [], lpi_scores: {} }),
      });
      return result.data;
    } catch (err) {
      console.error('Insight error:', err);
      return null;
    }
  }, []);

  return { messages, sendMessage, getInsight, loading };
}
