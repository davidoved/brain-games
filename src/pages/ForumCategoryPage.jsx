import { useParams, useNavigate } from 'react-router-dom';
import { useForum } from '../hooks/useForum.js';

export default function ForumCategoryPage() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const { getCategoryById, getThreadsByCategory } = useForum();

  const category = getCategoryById(categoryId);
  const threads = getThreadsByCategory(categoryId);

  if (!category) return <div style={{ color: '#fff', padding: 40 }}>קטגוריה לא נמצאה</div>;

  const formatTime = (ts) => {
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (mins < 1) return 'עכשיו';
    if (mins < 60) return `לפני ${mins} דקות`;
    if (hours < 24) return `לפני ${hours} שעות`;
    return `לפני ${days} ימים`;
  };

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '32px 24px', color: '#fff' }}>
      <button
        onClick={() => navigate('/forum')}
        style={{
          background: 'none',
          border: 'none',
          color: 'rgba(255,255,255,0.5)',
          fontSize: 14,
          cursor: 'pointer',
          marginBottom: 16,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        ← חזרה לפורום
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
        <div style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          background: category.color + '15',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 28,
        }}>
          {category.icon}
        </div>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 4px' }}>{category.name}</h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, margin: 0 }}>{category.description}</p>
        </div>
        <button
          onClick={() => navigate(`/forum/new?category=${categoryId}`)}
          style={{
            marginRight: 'auto',
            padding: '10px 20px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            border: 'none',
            borderRadius: 12,
            color: '#fff',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          ✚ נושא חדש
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {threads.length === 0 && (
          <div style={{ textAlign: 'center', padding: 60, color: 'rgba(255,255,255,0.3)' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>📝</div>
            <div>אין עדיין נושאים בקטגוריה זו</div>
            <div style={{ fontSize: 13, marginTop: 8 }}>היה הראשון לפתוח דיון!</div>
          </div>
        )}
        {threads.map((t) => {
          const lastReply = t.replies[t.replies.length - 1];
          return (
            <div
              key={t.id}
              onClick={() => navigate(`/forum/thread/${t.id}`)}
              style={{
                background: 'rgba(15,15,26,0.6)',
                borderRadius: 12,
                padding: 18,
                border: `1px solid ${t.pinned ? 'rgba(245,158,11,0.15)' : 'rgba(255,255,255,0.04)'}`,
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                {t.pinned && <span style={{ fontSize: 11, background: 'rgba(245,158,11,0.15)', color: '#f59e0b', padding: '2px 8px', borderRadius: 8 }}>📌 נעוץ</span>}
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>{t.title}</h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
                <span>{t.author}</span>
                <span>·</span>
                <span>{formatTime(t.createdAt)}</span>
                <span>·</span>
                <span>{t.views} צפיות</span>
                <span>·</span>
                <span>{t.replies.length} תגובות</span>
                {lastReply && (
                  <span style={{ marginRight: 'auto' }}>
                    תגובה אחרונה: {lastReply.author} ({formatTime(lastReply.createdAt)})
                  </span>
                )}
              </div>
              {t.tags.length > 0 && (
                <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                  {t.tags.map((tag) => (
                    <span key={tag} style={{ fontSize: 11, background: 'rgba(99,102,241,0.1)', color: '#818cf8', padding: '2px 8px', borderRadius: 8 }}>{tag}</span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
