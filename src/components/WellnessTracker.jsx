import { useState } from 'react';
import { useWellness } from '../hooks/useWellness.js';

const MOOD_EMOJIS = ['😫', '😟', '😐', '🙂', '😄'];
const STRESS_LABELS = ['נמוך מאוד', 'נמוך', 'בינוני', 'גבוה', 'גבוה מאוד'];
const SLEEP_QUALITY_LABELS = ['גרועה', 'חלשה', 'סבירה', 'טובה', 'מעולה'];

export default function WellnessTracker({ onClose }) {
  const { addEntry, getTodayEntry, getCorrelation, entryCount, log } = useWellness();
  const today = getTodayEntry();
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    sleepHours: today?.sleepHours || 7,
    sleepQuality: today?.sleepQuality || 3,
    exerciseMinutes: today?.exerciseMinutes || 30,
    exerciseIntensity: today?.exerciseIntensity || 2,
    mood: today?.mood || 3,
    stressLevel: today?.stressLevel || 3,
    meditationMinutes: today?.meditationMinutes || 0,
    waterLiters: today?.waterLiters || 2,
    notes: today?.notes || '',
  });

  const handleSubmit = () => {
    addEntry(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const correlation = getCorrelation([500, 520, 510, 540, 530, 550, 560, 580]);

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', color: '#fff', padding: '0 16px' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>מעקב בריאות יומי</h2>
      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, marginBottom: 24 }}>
        גורמי אורח חיים משפיעים ישירות על תפקוד קוגניטיבי. עקוב אחריהם כדי לקבל תובנות מותאמות.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 24 }}>
        {/* Sleep */}
        <div style={{ background: 'rgba(15,15,26,0.6)', borderRadius: 16, padding: 20, border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>🌙</span> שינה
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 8 }}>
              שעות שינה: <strong>{form.sleepHours}</strong>
            </label>
            <input
              type="range" min={0} max={12} step={0.5}
              value={form.sleepHours}
              onChange={(e) => setForm((f) => ({ ...f, sleepHours: parseFloat(e.target.value) }))}
              style={{ width: '100%', accentColor: '#6366f1' }}
            />
          </div>
          <div>
            <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 8 }}>
              איכות שינה: <strong>{SLEEP_QUALITY_LABELS[form.sleepQuality - 1]}</strong>
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setForm((f) => ({ ...f, sleepQuality: n }))}
                  style={{
                    flex: 1,
                    padding: '8px',
                    borderRadius: 8,
                    border: 'none',
                    background: form.sleepQuality === n ? '#6366f1' : 'rgba(255,255,255,0.05)',
                    color: '#fff',
                    fontSize: 12,
                    cursor: 'pointer',
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Exercise */}
        <div style={{ background: 'rgba(15,15,26,0.6)', borderRadius: 16, padding: 20, border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>🏃</span> פעילות גופנית
          </div>
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 8 }}>
              דקות: <strong>{form.exerciseMinutes}</strong>
            </label>
            <input
              type="range" min={0} max={120} step={5}
              value={form.exerciseMinutes}
              onChange={(e) => setForm((f) => ({ ...f, exerciseMinutes: parseInt(e.target.value) }))}
              style={{ width: '100%', accentColor: '#10b981' }}
            />
          </div>
        </div>

        {/* Mood & Stress */}
        <div style={{ background: 'rgba(15,15,26,0.6)', borderRadius: 16, padding: 20, border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>🧘</span> מצב נפשי
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 8 }}>מצב רוח</label>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setForm((f) => ({ ...f, mood: n }))}
                  style={{
                    fontSize: 28,
                    background: 'none',
                    border: 'none',
                    filter: form.mood === n ? 'none' : 'grayscale(100%) opacity(0.3)',
                    cursor: 'pointer',
                    transition: 'filter 0.2s',
                  }}
                >
                  {MOOD_EMOJIS[n - 1]}
                </button>
              ))}
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 8 }}>
              רמת לחץ: <strong>{STRESS_LABELS[form.stressLevel - 1]}</strong>
            </label>
            <input
              type="range" min={1} max={5} step={1}
              value={form.stressLevel}
              onChange={(e) => setForm((f) => ({ ...f, stressLevel: parseInt(e.target.value) }))}
              style={{ width: '100%', accentColor: '#ec4899' }}
            />
          </div>
          <div>
            <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 8 }}>
              מדיטציה (דקות): <strong>{form.meditationMinutes}</strong>
            </label>
            <input
              type="range" min={0} max={60} step={5}
              value={form.meditationMinutes}
              onChange={(e) => setForm((f) => ({ ...f, meditationMinutes: parseInt(e.target.value) }))}
              style={{ width: '100%', accentColor: '#8b5cf6' }}
            />
          </div>
        </div>

        {/* Notes */}
        <div style={{ background: 'rgba(15,15,26,0.6)', borderRadius: 16, padding: 20, border: '1px solid rgba(255,255,255,0.06)' }}>
          <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 8 }}>הערות (אופציונלי)</label>
          <textarea
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value.slice(0, 200) }))}
            placeholder="משהו שקרה היום שעשוי להשפיע על האימון..."
            style={{
              width: '100%',
              minHeight: 80,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 10,
              padding: 12,
              color: '#fff',
              fontSize: 13,
              resize: 'vertical',
            }}
          />
        </div>
      </div>

      <button
        onClick={handleSubmit}
        style={{
          width: '100%',
          padding: 14,
          background: saved ? '#10b981' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          border: 'none',
          borderRadius: 14,
          color: '#fff',
          fontSize: 16,
          fontWeight: 700,
          cursor: 'pointer',
          marginBottom: 24,
        }}
      >
        {saved ? '✓ נשמר בהצלחה' : 'שמור מעקב יומי'}
      </button>

      {/* Insights */}
      {correlation && correlation.insights.length > 0 && (
        <div style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(99,102,241,0.05))', borderRadius: 16, padding: 20, border: '1px solid rgba(16,185,129,0.15)' }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, color: '#34d399' }}>🔍 תובנות מהשבוע האחרון</div>
          <ul style={{ margin: 0, paddingRight: 20, color: 'rgba(255,255,255,0.8)', fontSize: 13, lineHeight: 2 }}>
            {correlation.insights.map((insight, i) => (
              <li key={i}>{insight}</li>
            ))}
          </ul>
        </div>
      )}

      {entryCount >= 3 && (
        <div style={{ marginTop: 20, textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>
          נקודות מעקב שנאספו: {entryCount} · ככל שיותר נתונים ייאספו, התובנות יהיו מדויקות יותר
        </div>
      )}
    </div>
  );
}
