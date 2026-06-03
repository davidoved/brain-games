import { useState, useCallback, useEffect } from 'react';

const ACHIEVEMENTS_KEY = 'da_brain_achievements';

const ACHIEVEMENT_DEFINITIONS = [
  // Training streaks
  { id: 'streak-3', name: 'רצף מתחיל', description: '3 ימי אימון רצופים', icon: '🔥', category: 'streak', requirement: 3, color: '#f59e0b' },
  { id: 'streak-7', name: 'שבוע שלם', description: '7 ימי אימון רצופים', icon: '🔥', category: 'streak', requirement: 7, color: '#f97316' },
  { id: 'streak-30', name: 'חודש של אש', description: '30 ימי אימון רצופים', icon: '🔥', category: 'streak', requirement: 30, color: '#ef4444' },
  { id: 'streak-100', name: 'אלוף הרצף', description: '100 ימי אימון רצופים', icon: '👑', category: 'streak', requirement: 100, color: '#a855f7' },

  // Games played
  { id: 'games-10', name: 'מתחיל', description: 'שחק 10 משחקים', icon: '🎮', category: 'games', requirement: 10, color: '#6366f1' },
  { id: 'games-100', name: 'שחקן נלהב', description: 'שחק 100 משחקים', icon: '🎮', category: 'games', requirement: 100, color: '#8b5cf6' },
  { id: 'games-500', name: 'ותיק', description: 'שחק 500 משחקים', icon: '🏆', category: 'games', requirement: 500, color: '#ec4899' },
  { id: 'games-1000', name: 'אגדה', description: 'שחק 1,000 משחקים', icon: '🏆', category: 'games', requirement: 1000, color: '#f59e0b' },

  // Score milestones
  { id: 'score-500', name: 'LPI 500', description: 'הגע ל-LPI 500', icon: '📈', category: 'score', requirement: 500, color: '#10b981' },
  { id: 'score-600', name: 'LPI 600', description: 'הגע ל-LPI 600', icon: '📈', category: 'score', requirement: 600, color: '#3b82f6' },
  { id: 'score-700', name: 'LPI 700', description: 'הגע ל-LPI 700', icon: '📈', category: 'score', requirement: 700, color: '#8b5cf6' },
  { id: 'score-800', name: 'LPI 800', description: 'הגע ל-LPI 800', icon: '⭐', category: 'score', requirement: 800, color: '#f59e0b' },

  // Domain mastery
  { id: 'master-memory', name: 'אמן הזיכרון', description: 'LPI זיכרון מעל 700', icon: '🧠', category: 'domain', requirement: 700, color: '#ec4899' },
  { id: 'master-attention', name: 'אמן הריכוז', description: 'LPI תשומת לב מעל 700', icon: '👁️', category: 'domain', requirement: 700, color: '#6366f1' },
  { id: 'master-speed', name: 'ברק מהיר', description: 'LPI מהירות מעל 700', icon: '⚡', category: 'domain', requirement: 700, color: '#f59e0b' },
  { id: 'master-problem', name: 'פותר בעיות', description: 'LPI פתרון בעיות מעל 700', icon: '🔧', category: 'domain', requirement: 700, color: '#10b981' },

  // Social
  { id: 'forum-1', name: 'משתתף ראשון', description: 'כתוב פוסט ראשון בפורום', icon: '💬', category: 'social', requirement: 1, color: '#3b82f6' },
  { id: 'forum-10', name: 'דמות מוכרת', description: '10 פוסטים בפורום', icon: '💬', category: 'social', requirement: 10, color: '#8b5cf6' },
  { id: 'multiplayer-1', name: 'מתחרה', description: 'שחק משחק ראשון נגד יריב', icon: '🤝', category: 'social', requirement: 1, color: '#ec4899' },
  { id: 'multiplayer-win', name: 'מנצח', description: 'נצח במשחק ראשון', icon: '🏅', category: 'social', requirement: 1, color: '#f59e0b' },

  // Wellness
  { id: 'wellness-7', name: 'מודע לבריאות', description: '7 ימים של מעקב בריאות', icon: '❤️', category: 'wellness', requirement: 7, color: '#ef4444' },
  { id: 'sleep-7', name: 'ישן טוב', description: '7 ימים עם 7+ שעות שינה', icon: '🌙', category: 'wellness', requirement: 7, color: '#3b82f6' },
  { id: 'exercise-7', name: 'פעיל', description: '7 ימים עם 30+ דקות ספורט', icon: '🏃', category: 'wellness', requirement: 7, color: '#10b981' },

  // Special
  { id: 'night-owl', name: 'ינשוף לילה', description: 'אמן ב-3 בלילה', icon: '🦉', category: 'special', requirement: 1, color: '#6366f1' },
  { id: 'early-bird', name: 'ציפור מוקדם', description: 'אמן לפני 6 בבוקר', icon: '🐦', category: 'special', requirement: 1, color: '#f59e0b' },
  { id: 'perfect-day', name: 'יום מושלם', description: 'השג 100% דיוק במשחק', icon: '💯', category: 'special', requirement: 1, color: '#ec4899' },
  { id: 'comeback', name: 'קאמבק', description: 'חזור אחרי הפסקה של 7 ימים', icon: '🔄', category: 'special', requirement: 1, color: '#10b981' },
];

export function useAchievements() {
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(ACHIEVEMENTS_KEY) || '[]');
    } catch {
      return [];
    }
  });

  const [newUnlock, setNewUnlock] = useState(null);

  useEffect(() => {
    localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(unlocked));
  }, [unlocked]);

  const checkUnlock = useCallback((stats) => {
    const newlyUnlocked = [];

    ACHIEVEMENT_DEFINITIONS.forEach((ach) => {
      if (unlocked.includes(ach.id)) return;

      let shouldUnlock = false;
      switch (ach.category) {
        case 'streak':
          shouldUnlock = (stats.streak || 0) >= ach.requirement;
          break;
        case 'games':
          shouldUnlock = (stats.totalGames || 0) >= ach.requirement;
          break;
        case 'score':
          shouldUnlock = (stats.overallLpi || 0) >= ach.requirement;
          break;
        case 'domain':
          shouldUnlock = (stats.domainLpi?.[ach.id.split('-')[1]] || 0) >= ach.requirement;
          break;
        case 'social':
          shouldUnlock = (stats.social?.[ach.id.split('-')[0]] || 0) >= ach.requirement;
          break;
        case 'wellness':
          shouldUnlock = (stats.wellness?.[ach.id.split('-')[0]] || 0) >= ach.requirement;
          break;
        case 'special':
          shouldUnlock = !!stats.special?.[ach.id];
          break;
      }

      if (shouldUnlock) {
        newlyUnlocked.push(ach);
      }
    });

    if (newlyUnlocked.length > 0) {
      setUnlocked((prev) => [...prev, ...newlyUnlocked.map((a) => a.id)]);
      setNewUnlock(newlyUnlocked[0]);
      setTimeout(() => setNewUnlock(null), 5000);
    }

    return newlyUnlocked;
  }, [unlocked]);

  const getProgress = useCallback((stats) => {
    return ACHIEVEMENT_DEFINITIONS.map((ach) => {
      const isUnlocked = unlocked.includes(ach.id);
      let current = 0;

      switch (ach.category) {
        case 'streak': current = stats.streak || 0; break;
        case 'games': current = stats.totalGames || 0; break;
        case 'score': current = stats.overallLpi || 0; break;
        case 'domain': current = stats.domainLpi?.[ach.id.split('-')[1]] || 0; break;
        case 'social': current = stats.social?.[ach.id.split('-')[0]] || 0; break;
        case 'wellness': current = stats.wellness?.[ach.id.split('-')[0]] || 0; break;
        case 'special': current = stats.special?.[ach.id] ? 1 : 0; break;
      }

      return {
        ...ach,
        unlocked: isUnlocked,
        progress: Math.min(current, ach.requirement),
        percent: isUnlocked ? 100 : Math.min((current / ach.requirement) * 100, 100),
      };
    });
  }, [unlocked]);

  const totalAchievements = ACHIEVEMENT_DEFINITIONS.length;
  const unlockedCount = unlocked.length;

  return {
    achievements: ACHIEVEMENT_DEFINITIONS,
    unlocked,
    unlockedCount,
    totalAchievements,
    newUnlock,
    checkUnlock,
    getProgress,
    completionRate: Math.round((unlockedCount / totalAchievements) * 100),
  };
}
