import { useState, useCallback, useEffect } from 'react';

const FORUM_KEY = 'da_brain_forum';

const DEFAULT_CATEGORIES = [
  { id: 'general', name: 'כללי', description: 'דיונים כלליים על המוח והקוגניציה', icon: '🧠', color: '#6366f1' },
  { id: 'memory', name: 'זיכרון', description: 'טיפים, טכניקות ומחקרים על זיכרון', icon: '📚', color: '#8b5cf6' },
  { id: 'attention', name: 'תשומת לב וריכוז', description: 'ADHD, ריכוז עמוק, מולטיטסקינג', icon: '🎯', color: '#10b981' },
  { id: 'sleep', name: 'שינה ומוח', description: 'שינה, חלומות, מחזורי שינה', icon: '🌙', color: '#3b82f6' },
  { id: 'nutrition', name: 'תזונה למוח', description: 'מזונות שמחזקים את המוח', icon: '🥗', color: '#f59e0b' },
  { id: 'exercise', name: 'ספורט ומוח', description: 'כושר גופני ובריאות קוגניטיבית', icon: '🏃', color: '#ec4899' },
  { id: 'aging', name: 'גיל והזדקנות', description: 'שמירה על חדות מחשבתית בגיל מבוגר', icon: '👴', color: '#ef4444' },
  { id: 'research', name: 'מחקר ומדע', description: 'מאמרים מדעיים, מחקרים חדשים', icon: '🔬', color: '#06b6d4' },
  { id: 'mental-health', name: 'בריאות נפשית', description: 'חרדה, דיכאון, מודעות עצמית', icon: '💚', color: '#84cc16' },
  { id: 'tech', name: 'טכנולוגיה ומוח', description: 'AI, ממשקי מוח-מכונה, נוירוטכנולוגיה', icon: '🤖', color: '#a855f7' },
];

const DEFAULT_THREADS = [
  {
    id: 't_1',
    categoryId: 'memory',
    title: 'טכניקת ארמון הזיכרון — מדריך מלא',
    author: 'ד״ר יובל',
    authorAvatar: '👨‍⚕️',
    createdAt: Date.now() - 86400000 * 3,
    views: 342,
    replies: [
      { id: 'r_1', author: 'שרה', avatar: '👩', content: 'עשיתי את זה לבחינות וזה עובד מדהים!', createdAt: Date.now() - 86400000 * 2, likes: 12 },
      { id: 'r_2', author: 'אבי', avatar: '👨', content: 'יש לינק למדריך וידאו?', createdAt: Date.now() - 86400000, likes: 3 },
      { id: 'r_3', author: 'ד״ר יובל', avatar: '👨‍⚕️', content: 'כן, הוספתי קישור בפוסט המקורי.', createdAt: Date.now() - 43200000, likes: 8 },
    ],
    pinned: true,
    tags: ['זיכרון', 'טכניקות', 'למידה'],
  },
  {
    id: 't_2',
    categoryId: 'sleep',
    title: 'למה אני מתעורר כל בוקר עייף למרות 8 שעות שינה?',
    author: 'נועה',
    authorAvatar: '👩',
    createdAt: Date.now() - 86400000 * 5,
    views: 567,
    replies: [
      { id: 'r_4', author: 'ד״ר רונית', avatar: '👩‍⚕️', content: 'יכול להיות שאתה מתעורר באמצע מחזור שינה עמוק. נסה אפליקציית Sleep Cycle.', createdAt: Date.now() - 86400000 * 4, likes: 24 },
      { id: 'r_5', author: 'משה', avatar: '👴', content: 'אני עברתי בדיקת שינה וגילו שינה קלה. שווה לבדוק.', createdAt: Date.now() - 86400000 * 3, likes: 15 },
      { id: 'r_6', author: 'נועה', avatar: '👩', content: 'תודה! אכנס לבדיקה.', createdAt: Date.now() - 86400000 * 2, likes: 2 },
      { id: 'r_7', author: 'ד״ר רונית', avatar: '👩‍⚕️', content: 'בהצלחה! תעדכני.', createdAt: Date.now() - 86400000, likes: 4 },
    ],
    pinned: false,
    tags: ['שינה', 'עייפות', 'בריאות'],
  },
  {
    id: 't_3',
    categoryId: 'nutrition',
    title: 'אומגה 3 — באמת עוזר למוח?',
    author: 'איתי',
    authorAvatar: '👨',
    createdAt: Date.now() - 86400000 * 7,
    views: 890,
    replies: [
      { id: 'r_8', author: 'דיאטנית מיכל', avatar: '👩‍⚕️', content: 'מחקרים מראים ש-DHA (סוג של אומגה 3) חיוני לתפקוד המוח. מומלץ ממקורות ימיים.', createdAt: Date.now() - 86400000 * 6, likes: 31 },
      { id: 'r_9', author: 'יוסי', avatar: '👨', content: 'אני לוקח 6 חודשים ומרגיש שיפור בזיכרון.', createdAt: Date.now() - 86400000 * 5, likes: 18 },
    ],
    pinned: false,
    tags: ['תזונה', 'אומגה 3', 'תוספים'],
  },
  {
    id: 't_4',
    categoryId: 'general',
    title: 'ברוכים הבאים לפורום המוח! כללי ומבנה',
    author: 'מנהל הפורום',
    authorAvatar: '🧠',
    createdAt: Date.now() - 86400000 * 30,
    views: 2100,
    replies: [
      { id: 'r_10', author: 'רוני', avatar: '👩', content: 'מעולה! שמחה להצטרף.', createdAt: Date.now() - 86400000 * 28, likes: 7 },
    ],
    pinned: true,
    tags: ['כללי', 'כללי הפורום'],
  },
  {
    id: 't_5',
    categoryId: 'attention',
    title: 'איך להתמודד עם הפרעות בזמן עבודה מהבית?',
    author: 'דנה',
    authorAvatar: '👩',
    createdAt: Date.now() - 86400000 * 2,
    views: 234,
    replies: [
      { id: 'r_11', author: 'אלון', avatar: '👨', content: 'Pomodoro + מצב מטוס על הטלפון = משחק שינוי.', createdAt: Date.now() - 86400000, likes: 9 },
    ],
    pinned: false,
    tags: ['ריכוז', 'עבודה מהבית', 'פרודוקטיביות'],
  },
  {
    id: 't_6',
    categoryId: 'aging',
    title: 'האם אימון קוגניטיבי מונע דמנציה?',
    author: 'רחל',
    authorAvatar: '👵',
    createdAt: Date.now() - 86400000 * 10,
    views: 1204,
    replies: [
      { id: 'r_12', author: 'ד״ר אבי', avatar: '👨‍⚕️', content: 'המחקר מראה שאימון קוגניטיבי מגדיל את "עתודה קוגניטיבית" ומפחית סיכון ב-30-40%.', createdAt: Date.now() - 86400000 * 9, likes: 45 },
      { id: 'r_13', author: 'יעל', avatar: '👩', content: 'אמא שלי בת 72 ומשחקת כל יום. היא חדה כתער.', createdAt: Date.now() - 86400000 * 8, likes: 22 },
    ],
    pinned: true,
    tags: ['דמנציה', 'מניעה', 'גיל'],
  },
];

function loadForumData() {
  try {
    const stored = localStorage.getItem(FORUM_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return { categories: DEFAULT_CATEGORIES, threads: DEFAULT_THREADS };
}

function saveForumData(data) {
  localStorage.setItem(FORUM_KEY, JSON.stringify(data));
}

export function useForum() {
  const [data, setData] = useState(() => loadForumData());

  const categories = data.categories;
  const threads = data.threads;

  const getCategoryById = useCallback((id) => categories.find((c) => c.id === id), [categories]);
  const getThreadsByCategory = useCallback((categoryId) => threads.filter((t) => t.categoryId === categoryId), [threads]);
  const getThreadById = useCallback((id) => threads.find((t) => t.id === id), [threads]);
  const getPinnedThreads = useCallback(() => threads.filter((t) => t.pinned), [threads]);
  const getRecentThreads = useCallback(() => [...threads].sort((a, b) => b.createdAt - a.createdAt).slice(0, 10), [threads]);
  const getPopularThreads = useCallback(() => [...threads].sort((a, b) => b.views - a.views).slice(0, 10), [threads]);
  const getTotalStats = useCallback(() => ({
    threads: threads.length,
    posts: threads.reduce((sum, t) => sum + t.replies.length, 0),
    members: new Set(threads.flatMap((t) => [t.author, ...t.replies.map((r) => r.author)])).size,
  }), [threads]);

  const createThread = useCallback((categoryId, title, content, author = 'אתה', tags = []) => {
    const newThread = {
      id: `t_${Date.now()}`,
      categoryId,
      title: title.slice(0, 120),
      author,
      authorAvatar: '👤',
      createdAt: Date.now(),
      views: 0,
      replies: [
        { id: `r_${Date.now()}`, author, avatar: '👤', content, createdAt: Date.now(), likes: 0 },
      ],
      pinned: false,
      tags: tags.slice(0, 3),
    };
    setData((prev) => {
      const updated = { ...prev, threads: [newThread, ...prev.threads] };
      saveForumData(updated);
      return updated;
    });
    return newThread;
  }, []);

  const addReply = useCallback((threadId, content, author = 'אתה') => {
    setData((prev) => {
      const updatedThreads = prev.threads.map((t) => {
        if (t.id !== threadId) return t;
        return {
          ...t,
          replies: [
            ...t.replies,
            { id: `r_${Date.now()}`, author, avatar: '👤', content, createdAt: Date.now(), likes: 0 },
          ],
        };
      });
      const updated = { ...prev, threads: updatedThreads };
      saveForumData(updated);
      return updated;
    });
  }, []);

  const likeReply = useCallback((threadId, replyId) => {
    setData((prev) => {
      const updatedThreads = prev.threads.map((t) => {
        if (t.id !== threadId) return t;
        return {
          ...t,
          replies: t.replies.map((r) => (r.id === replyId ? { ...r, likes: r.likes + 1 } : r)),
        };
      });
      const updated = { ...prev, threads: updatedThreads };
      saveForumData(updated);
      return updated;
    });
  }, []);

  const incrementViews = useCallback((threadId) => {
    setData((prev) => {
      const updatedThreads = prev.threads.map((t) => (t.id === threadId ? { ...t, views: t.views + 1 } : t));
      const updated = { ...prev, threads: updatedThreads };
      saveForumData(updated);
      return updated;
    });
  }, []);

  return {
    categories,
    threads,
    getCategoryById,
    getThreadsByCategory,
    getThreadById,
    getPinnedThreads,
    getRecentThreads,
    getPopularThreads,
    getTotalStats,
    createThread,
    addReply,
    likeReply,
    incrementViews,
  };
}
