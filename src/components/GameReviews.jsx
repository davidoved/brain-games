import { useState } from 'react';
import { useReviews } from '../hooks/useReviews.js';

const TAGS = ['מאתגר', 'מהנה', 'מועיל', 'מתסכל', 'ממכר', 'קל מדי', 'קשה מדי'];

export default function GameReviews({ gameId, gameName }) {
  const { reviews, addReview, markHelpful, averageRating, ratingDistribution, total } = useReviews(gameId);
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!text.trim()) return;
    addReview(rating, text, selectedTags);
    setText('');
    setSelectedTags([]);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag].slice(0, 3)
    );
  };

  return (
    <div style={{ color: '#fff' }}>
      {/* Summary */}
      <div style={{ display: 'flex', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
        <div style={{ textAlign: 'center', minWidth: 120 }}>
          <div style={{ fontSize: 42, fontWeight: 800 }}>{averageRating}</div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>{total} ביקורות</div>
        </div>
        <div style={{ flex: 1, minWidth: 200 }}>
          {ratingDistribution.map((d) => (
            <div key={d.stars} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', width: 40 }}>{d.stars} ⭐</span>
              <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ width: `${d.pct}%`, height: '100%', background: '#f59e0b', borderRadius: 3, transition: 'width 0.5s' }} />
              </div>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', width: 30 }}>{d.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Write Review */}
      <div style={{ background: 'rgba(15,15,26,0.6)', borderRadius: 16, padding: 20, border: '1px solid rgba(255,255,255,0.06)', marginBottom: 24 }}>
        <h4 style={{ margin: '0 0 16px', fontSize: 15 }}>כתוב ביקורת על {gameName}</h4>

        <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexDirection: 'row-reverse' }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setRating(n)}
              style={{
                fontSize: 24,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: n <= rating ? '#f59e0b' : 'rgba(255,255,255,0.15)',
                transition: 'color 0.2s',
              }}
            >
              ★
            </button>
          ))}
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 500))}
          placeholder="איך המשחק עזר לך? מה שיפרת?"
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
            marginBottom: 12,
          }}
        />

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
          {TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              style={{
                padding: '5px 12px',
                borderRadius: 20,
                border: 'none',
                fontSize: 12,
                cursor: 'pointer',
                background: selectedTags.includes(tag) ? 'rgba(99,102,241,0.25)' : 'rgba(255,255,255,0.05)',
                color: selectedTags.includes(tag) ? '#818cf8' : 'rgba(255,255,255,0.5)',
              }}
            >
              {tag}
            </button>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          disabled={!text.trim()}
          style={{
            padding: '10px 24px',
            background: submitted ? '#10b981' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            border: 'none',
            borderRadius: 10,
            color: '#fff',
            fontWeight: 700,
            cursor: 'pointer',
            opacity: text.trim() ? 1 : 0.5,
          }}
        >
          {submitted ? '✓ פורסם!' : 'פרסם ביקורת'}
        </button>
      </div>

      {/* Reviews List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {reviews.length === 0 && (
          <div style={{ textAlign: 'center', padding: 32, color: 'rgba(255,255,255,0.3)' }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>📝</div>
            עדיין אין ביקורות — היה הראשון לכתוב!
          </div>
        )}
        {reviews.map((review) => (
          <div
            key={review.id}
            style={{
              background: 'rgba(15,15,26,0.6)',
              borderRadius: 12,
              padding: 16,
              border: '1px solid rgba(255,255,255,0.04)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(99,102,241,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>
                {review.avatar}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{review.author}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>
                  {new Date(review.timestamp).toLocaleDateString('he-IL')}
                </div>
              </div>
              <div style={{ color: '#f59e0b', fontSize: 14 }}>
                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
              </div>
            </div>
            <p style={{ margin: '0 0 10px', fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
              {review.text}
            </p>
            {review.tags.length > 0 && (
              <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
                {review.tags.map((tag) => (
                  <span key={tag} style={{ fontSize: 11, color: '#818cf8', background: 'rgba(99,102,241,0.1)', padding: '3px 10px', borderRadius: 12 }}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <button
              onClick={() => markHelpful(review.id)}
              style={{
                background: 'none',
                border: 'none',
                color: 'rgba(255,255,255,0.4)',
                fontSize: 12,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              👍 מועיל ({review.helpful})
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
