import { useState, useEffect, useCallback } from 'react';

const CHALLENGE_KEY = 'da_brain_daily_challenge';
const STREAK_KEY = 'da_brain_streak';

function getTodayKey() {
  return new Date().toISOString().split('T')[0];
}

function generateDailyChallenge(dateKey) {
  // Deterministic pseudo-random based on date
  const seed = dateKey.split('').reduce((s, c) => s + c.charCodeAt(0), 0);
  const rand = (n) => Math.floor((Math.sin(seed * n + 1) + 1) / 2 * 100) % 100;

  const gameTypes = [
    { id: 'reaction', name: 'זמן תגובה', domain: 'מהירות', icon: '⚡' },
    { id: 'memory', name: 'זיכרון רשת', domain: 'זיכרון', icon: '🧠' },
    { id: 'stroop', name: 'אפקט סטרופ', domain: 'גמישות', icon: '🎨' },
    { id: 'nback', name: 'N-Back', domain: 'זיכרון עבודה', icon: '🔄' },
    { id: 'math', name: 'חישוב מהיר', domain: 'מהירות', icon: '🔢' },
    { id: 'focus', name: 'רשת מיקוד', domain: 'תשומת לב', icon: '👁️' },
  ];

  const game = gameTypes[rand(1) % gameTypes.length];
  const targets = [
    { type: 'score', label: 'השג ניקוד', value: 500 + rand(2) * 50, unit: 'נקודות' },
    { type: 'accuracy', label: 'השג דיוק', value: 80 + rand(3) % 20, unit: '%' },
    { type: 'streak', label: 'רצף נכונות', value: 10 + rand(4) % 10, unit: 'ברצף' },
    { type: 'time', label: 'שחק', value: 5 + rand(5) % 10, unit: 'דקות' },
  ];
  const target = targets[rand(6) % targets.length];

  const difficulties = ['קל', 'בינוני', 'מאתגר', 'קשה'];
  const difficulty = difficulties[rand(7) % difficulties.length];

  return {
    date: dateKey,
    game,
    target,
    difficulty,
    reward: { points: 100 + rand(8) * 10, badge: rand(9) > 70 },
    completed: false,
    progress: 0,
  };
}

export function useDailyChallenge() {
  const [challenge, setChallenge] = useState(() => {
    const today = getTodayKey();
    try {
      const stored = JSON.parse(localStorage.getItem(CHALLENGE_KEY) || '{}');
      if (stored.date === today) return stored;
    } catch { /* ignore */ }
    return generateDailyChallenge(today);
  });

  const [streak, setStreak] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STREAK_KEY) || '{"current":0,"best":0,"lastDate":""}');
    } catch {
      return { current: 0, best: 0, lastDate: '' };
    }
  });

  useEffect(() => {
    localStorage.setItem(CHALLENGE_KEY, JSON.stringify(challenge));
  }, [challenge]);

  useEffect(() => {
    localStorage.setItem(STREAK_KEY, JSON.stringify(streak));
  }, [streak]);

  const updateProgress = useCallback((value) => {
    setChallenge((prev) => {
      if (prev.completed) return prev;
      const newProgress = Math.min(value, prev.target.value * 1.2);
      const completed = newProgress >= prev.target.value;

      if (completed && !prev.completed) {
        setStreak((s) => {
          const today = getTodayKey();
          const last = s.lastDate;
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayKey = yesterday.toISOString().split('T')[0];

          const newCurrent = last === yesterdayKey || last === today ? s.current + 1 : 1;
          return {
            current: newCurrent,
            best: Math.max(s.best, newCurrent),
            lastDate: today,
          };
        });
      }

      return { ...prev, progress: newProgress, completed };
    });
  }, []);

  const getTimeUntilNext = useCallback(() => {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    const diff = tomorrow - now;
    const hours = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    return `${hours}ש ${mins}ד`;
  }, []);

  return {
    challenge,
    streak,
    updateProgress,
    getTimeUntilNext,
  };
}
