import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useForum } from '../hooks/useForum.js';

const SUGGESTED_TAGS = ['זיכרון', 'תשומת לב', 'שינה', 'תזונה', 'ספורט', 'מדיטציה', 'לחץ', 'גיל', 'מחקר', 'טיפים'];

export default function NewThreadPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { categories, createThread } = useForum();

  const initialCategory = searchParams.get('category') || categories[0].id;

  const [categoryId, setCategoryId] = useState(initialCategory);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag].slice(0, 3)
    );
  };

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) return;
    const thread = createThread(categoryId, title, content, 'אתה', selectedTags);
    setSubmitted(true);
    setTimeout(() => {
      navigate(`/forum/thread/${thread.id}`);
    }, 500);
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '32px 24px', color: '#fff' }}>
      <button
        onClick={() => navigate('/forum')}
        style={{
          background: 'none',
          border: 'none',
          color: 'rgba(255,255,255,0.5)',
          fontSize: 14,
          cursor: 'pointer',
          marginBottom: 20,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        ← חזרה לפורום
      </button>

      <h1 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 24px' }}>פתח נושא חדש</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Category */}
        <div>
          <label style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 8, fontWeight: 600 }}>
            קטגוריה
          </label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            style={{
              width: '100%',
              padding: 12,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 12,
              color: '#fff',
              fontSize: 14,
            }}
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id} style={{ background: '#0f0f1a' }}>
                {c.icon} {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Title */}
        <div>
          <label style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 8, fontWeight: 600 }}>
            כותרת
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value.slice(0, 120))}
            placeholder="מה הנושא שלך?"
            style={{
              width: '100%',
              padding: 12,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 12,
              color: '#fff',
              fontSize: 14,
            }}
          />
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 4, display: 'block' }}>
            {title.length}/120
          </span>
        </div>

        {/* Content */}
        <div>
          <label style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 8, fontWeight: 600 }}>
            תוכן
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value.slice(0, 2000))}
            placeholder="תאר את הנושא שלך בפירוט..."
            style={{
              width: '100%',
              minHeight: 180,
              padding: 14,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 12,
              color: '#fff',
              fontSize: 14,
              resize: 'vertical',
            }}
          />
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 4, display: 'block' }}>
            {content.length}/2000
          </span>
        </div>

        {/* Tags */}
        <div>
          <label style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 8, fontWeight: 600 }}>
            תגיות (עד 3)
          </label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {SUGGESTED_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                style={{
                  padding: '6px 14px',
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
        </div>

        {/* Guidelines */}
        <div style={{
          background: 'rgba(16,185,129,0.05)',
          borderRadius: 12,
          padding: 16,
          border: '1px solid rgba(16,185,129,0.1)',
        }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#34d399', marginBottom: 8 }}>📋 כללי הפורום</div>
          <ul style={{ margin: 0, paddingRight: 18, fontSize: 12, color: 'rgba(255,255,255,0.5)', lineHeight: 1.8 }}>
            <li>השתדל להיות מכובד ומבוסס עובדות</li>
            <li>אם מציע טיפ רפואי — ציין שזו חוויה אישית, לא ייעוץ מקצועי</li>
            <li>שתף מקורות כשמציג טענות מדעיות</li>
            <li>עודד ותמוך בחברי הקהילה</li>
          </ul>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={!title.trim() || !content.trim() || submitted}
          style={{
            width: '100%',
            padding: 14,
            background: title.trim() && content.trim() ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.08)',
            border: 'none',
            borderRadius: 14,
            color: '#fff',
            fontSize: 16,
            fontWeight: 700,
            cursor: title.trim() && content.trim() ? 'pointer' : 'default',
          }}
        >
          {submitted ? '✓ נשלח!' : 'פרסם נושא'}
        </button>
      </div>
    </div>
  );
}
