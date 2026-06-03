import { useState, useCallback, useEffect } from 'react';

const WELLNESS_KEY = 'da_brain_wellness_log';

export function useWellness() {
  const [log, setLog] = useState(() => {
    try {
      const stored = localStorage.getItem(WELLNESS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(WELLNESS_KEY, JSON.stringify(log));
  }, [log]);

  const addEntry = useCallback((entry) => {
    const record = {
      id: `w_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      date: new Date().toISOString().split('T')[0],
      timestamp: Date.now(),
      sleepHours: entry.sleepHours ?? null,
      sleepQuality: entry.sleepQuality ?? null,
      exerciseMinutes: entry.exerciseMinutes ?? null,
      exerciseIntensity: entry.exerciseIntensity ?? null,
      mood: entry.mood ?? null,
      stressLevel: entry.stressLevel ?? null,
      caffeineMg: entry.caffeineMg ?? null,
      alcoholUnits: entry.alcoholUnits ?? null,
      waterLiters: entry.waterLiters ?? null,
      screenTimeMinutes: entry.screenTimeMinutes ?? null,
      meditationMinutes: entry.meditationMinutes ?? null,
      notes: entry.notes ?? '',
    };
    setLog((prev) => {
      const filtered = prev.filter((r) => r.date !== record.date);
      return [...filtered, record].sort((a, b) => a.timestamp - b.timestamp);
    });
    return record;
  }, []);

  const getCorrelation = useCallback((cognitiveScores) => {
    if (log.length < 3 || !cognitiveScores?.length) return null;

    const last7 = log.slice(-7);
    const avgSleep = last7.reduce((s, r) => s + (r.sleepHours || 0), 0) / last7.length;
    const avgExercise = last7.reduce((s, r) => s + (r.exerciseMinutes || 0), 0) / last7.length;
    const avgMood = last7.reduce((s, r) => s + (r.mood || 0), 0) / last7.length;
    const avgStress = last7.reduce((s, r) => s + (r.stressLevel || 0), 0) / last7.length;
    const avgMeditation = last7.reduce((s, r) => s + (r.meditationMinutes || 0), 0) / last7.length;

    const lastScore = cognitiveScores[cognitiveScores.length - 1];
    const prevScore = cognitiveScores[cognitiveScores.length - 8] || cognitiveScores[0];
    const scoreChange = lastScore - prevScore;

    const insights = [];
    if (avgSleep >= 7 && scoreChange > 0) {
      insights.push('שינה מספקת מקושרת לשיפור בביצועים הקוגניטיביים שלך');
    } else if (avgSleep < 6 && scoreChange < 0) {
      insights.push('מחסור בשינה עשוי להשפיע לרעה על הביצועים — נסה לישון 7-8 שעות');
    }
    if (avgExercise >= 30 && scoreChange > 0) {
      insights.push('פעילות גופנית קבועה תומכת בתפקוד קוגניטיבי טוב');
    }
    if (avgMeditation >= 10 && scoreChange > 0) {
      insights.push('מדיטציה יומית מתאפשרת לשיפור בתשומת לב');
    }
    if (avgStress > 7) {
      insights.push('רמות לחץ גבוהות זוהו — נסה תרגילי נשימה או מדיטציה');
    }

    return {
      period: '7_days',
      metrics: { avgSleep, avgExercise, avgMood, avgStress, avgMeditation },
      scoreChange,
      insights,
    };
  }, [log]);

  const getTodayEntry = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    return log.find((r) => r.date === today) || null;
  }, [log]);

  return { log, addEntry, getCorrelation, getTodayEntry, entryCount: log.length };
}
