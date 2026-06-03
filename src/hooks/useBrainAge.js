import { useState, useCallback } from 'react';

const DOMAINS = [
  { key: 'memory', name: 'זיכרון', weight: 0.2, tests: ['nback', 'grid', 'digit'] },
  { key: 'attention', name: 'תשומת לב', weight: 0.2, tests: ['stroop', 'focus', 'flanker'] },
  { key: 'speed', name: 'מהירות עיבוד', weight: 0.15, tests: ['reaction', 'aim', 'search'] },
  { key: 'flexibility', name: 'גמישות מחשבתית', weight: 0.15, tests: ['switch', 'stroop-advanced'] },
  { key: 'problemSolving', name: 'פתרון בעיות', weight: 0.2, tests: ['tower', 'sequence', 'planning'] },
  { key: 'language', name: 'שפה', weight: 0.1, tests: ['word', 'verbal'] },
];

const AGE_NORMS = {
  '18-25': { memory: 650, attention: 640, speed: 700, flexibility: 620, problemSolving: 610, language: 630 },
  '26-35': { memory: 620, attention: 610, speed: 660, flexibility: 590, problemSolving: 590, language: 610 },
  '36-45': { memory: 580, attention: 580, speed: 600, flexibility: 550, problemSolving: 570, language: 590 },
  '46-55': { memory: 540, attention: 540, speed: 540, flexibility: 500, problemSolving: 530, language: 560 },
  '56-65': { memory: 490, attention: 500, speed: 480, flexibility: 450, problemSolving: 480, language: 520 },
  '65+': { memory: 440, attention: 450, speed: 420, flexibility: 400, problemSolving: 430, language: 480 },
};

export function useBrainAge() {
  const [results, setResults] = useState(null);
  const [inProgress, setInProgress] = useState(false);
  const [currentTest, setCurrentTest] = useState(0);
  const [scores, setScores] = useState({});

  const startAssessment = useCallback(() => {
    setInProgress(true);
    setCurrentTest(0);
    setScores({});
    setResults(null);
  }, []);

  const submitTestScore = useCallback((testId, score, maxScore) => {
    const normalized = Math.min((score / maxScore) * 1000, 1000);
    setScores((prev) => ({ ...prev, [testId]: Math.round(normalized) }));
    setCurrentTest((prev) => prev + 1);
  }, []);

  const calculateBrainAge = useCallback((userAge) => {
    const domainScores = {};

    DOMAINS.forEach((domain) => {
      const domainTests = domain.tests;
      const testScores = domainTests
        .map((t) => scores[t])
        .filter((s) => s !== undefined);

      if (testScores.length > 0) {
        const avg = testScores.reduce((a, b) => a + b, 0) / testScores.length;
        domainScores[domain.key] = Math.round(avg);
      } else {
        domainScores[domain.key] = 500;
      }
    });

    // Find which age bracket matches best
    let bestMatch = null;
    let minDiff = Infinity;

    Object.entries(AGE_NORMS).forEach(([ageBracket, norms]) => {
      const diff = DOMAINS.reduce((sum, d) => {
        const userScore = domainScores[d.key] || 500;
        const normScore = norms[d.key];
        return sum + Math.abs(userScore - normScore) * d.weight;
      }, 0);

      if (diff < minDiff) {
        minDiff = diff;
        bestMatch = ageBracket;
      }
    });

    // Parse age bracket
    const brainAge = bestMatch === '65+' ? 70 : parseInt(bestMatch?.split('-')[0] || '35') + 5;
    const cognitiveAge = Math.round(brainAge);
    const ageDiff = userAge - cognitiveAge;

    // Calculate percentile (simulated)
    const overallScore = DOMAINS.reduce((sum, d) => {
      const score = domainScores[d.key] || 500;
      return sum + score * d.weight;
    }, 0);

    const percentile = Math.min(Math.max(Math.round((overallScore / 1000) * 100), 5), 99);

    // Generate personalized insights
    const insights = [];
    const sortedDomains = Object.entries(domainScores).sort((a, b) => b[1] - a[1]);
    const strongest = sortedDomains[0];
    const weakest = sortedDomains[sortedDomains.length - 1];

    const domainNames = {
      memory: 'זיכרון', attention: 'תשומת לב', speed: 'מהירות',
      flexibility: 'גמישות', problemSolving: 'פתרון בעיות', language: 'שפה',
    };

    insights.push(`התחום החזק ביותר שלך הוא ${domainNames[strongest[0]]} עם ציון ${strongest[1]}.`);
    insights.push(`התחום שדורש תשומת לב הוא ${domainNames[weakest[0]]} — נסה לאמן אותו 3 פעמים בשבוע.`);

    if (ageDiff > 5) {
      insights.push(`מוחך צעיר ב-${ageDiff} שנים מגילך האמיתי! המשך לאמן כדי לשמור על היתרון.`);
    } else if (ageDiff < -5) {
      insights.push(`קצב האימון הנוכחי שלך מומלץ — שפר את אורח החיים והתזונה לשיפור.`);
    } else {
      insights.push(`מוחך מתאים לגילך — שמור על שגרת אימון קבועה.`);
    }

    if (domainScores.speed > 700) {
      insights.push(`מהירות העיבוד שלך יוצאת דופן — נסה משחקים מתקדמים יותר.`);
    }

    const result = {
      cognitiveAge,
      chronologicalAge: userAge,
      ageDiff,
      percentile,
      overallScore: Math.round(overallScore),
      domainScores,
      insights,
      strongest: { domain: strongest[0], score: strongest[1] },
      weakest: { domain: weakest[0], score: weakest[1] },
      assessmentDate: new Date().toISOString(),
    };

    setResults(result);
    setInProgress(false);

    // Save to history
    try {
      const history = JSON.parse(localStorage.getItem('da_brain_age_history') || '[]');
      history.push(result);
      localStorage.setItem('da_brain_age_history', JSON.stringify(history.slice(-12)));
    } catch { /* ignore */ }

    return result;
  }, [scores]);

  const getHistory = useCallback(() => {
    try {
      return JSON.parse(localStorage.getItem('da_brain_age_history') || '[]');
    } catch {
      return [];
    }
  }, []);

  return {
    inProgress,
    currentTest,
    totalTests: 6,
    scores,
    results,
    startAssessment,
    submitTestScore,
    calculateBrainAge,
    getHistory,
  };
}
