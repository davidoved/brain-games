import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForum } from '../hooks/useForum.js';

export default function ForumPage() {
  const navigate = useNavigate();
  const { categories, getPinnedThreads, getRecentThreads, getTotalStats } = useForum();
  const [activeTab, setActiveTab] = useState('categories');

  const pinned = getPinnedThreads();
  const recent = getRecentThreads();
  const stats = getTotalStats();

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
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px', color: '#fff' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 800, margin: '0 0 8px' }}>פורום המוח</h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, margin: 0 }}>
            קהילה של אנשים שמתעמקים בבריאות המוח
          </p>
        </div>
        <Link to="/forum/new">
          <button
            style={{
              padding: '10px 20px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              border: 'none',
              borderRadius: 12,
              color: '#fff',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            ✚ פתח נושא חדש
          </button>
        </Link>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 28, flexWrap: 'wrap' }}>
        {[
          { label: 'נושאים', value: stats.threads, icon: '📝' },
          { label: 'תגובות', value: stats.posts, icon: '💬' },
          { label: 'חברים', value: stats.members, icon: '👥' },
        ].map((s) => (
          <div
            key={s.label}
            style={{
              background: 'rgba(15,15,26,0.6)',
              borderRadius: 14,
              padding: '14px 20px',
              border: '1px solid rgba(255,255,255,0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              minWidth: 130,
            }}
          >
            <span style={{ fontSize: 22 }}>{s.icon}</span>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800 }}>{s.value.toLocaleString()}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: 12 }}>
        {[
          { id: 'categories', label: 'קטגוריות' },
          { id: 'recent', label: 'אחרונים' },
          { id: 'pinned', label: 'נעוצים' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '8px 18px',
              borderRadius: 10,
              border: 'none',
              background: activeTab === tab.id ? 'rgba(99,102,241,0.2)' : 'transparent',
              color: activeTab === tab.id ? '#818cf8' : 'rgba(255,255,255,0.5)',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Categories Tab */}
      {activeTab === 'categories' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => navigate(`/forum/category/${cat.id}`)}
              style={{
                background: 'rgba(15,15,26,0.6)',
                borderRadius: 16,
                padding: 20,
                border: '1px solid rgba(255,255,255,0.06)',
                cursor: 'pointer',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = cat.color + '30'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: cat.color + '15',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                }}>
                  {cat.icon}
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>{cat.name}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{cat.description}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recent Tab */}
      {activeTab === 'recent' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {recent.map((t) => (
            <ThreadRow key={t.id} thread={t} formatTime={formatTime} navigate={navigate} />
          ))}
        </div>
      )}

      {/* Pinned Tab */}
      {activeTab === 'pinned' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {pinned.map((t) => (
            <ThreadRow key={t.id} thread={t} formatTime={formatTime} navigate={navigate} pinned />
          ))}
        </div>
      )}
    </div>
  );
}

function ThreadRow({ thread, formatTime, navigate, pinned }) {
  const lastReply = thread.replies[thread.replies.length - 1];
  return (
    <div
      onClick={() => navigate(`/forum/thread/${thread.id}`)}
      style={{
        background: 'rgba(15,15,26,0.6)',
        borderRadius: 12,
        padding: 16,
        border: `1px solid ${pinned ? 'rgba(245,158,11,0.15)' : 'rgba(255,255,255,0.04)'}`,
        cursor: 'pointer',
        display: 'flex',
        gap: 14,
        alignItems: 'center',
      }}
    >
      <div style={{ fontSize: 20 }}>{thread.authorAvatar}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          {pinned && <span style={{ fontSize: 11, background: 'rgba(245,158,11,0.15)', color: '#f59e0b', padding: '2px 8px', borderRadius: 8 }}>📌 נעוץ</span>}
          <h4 style={{ margin: 0, fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{thread.title}</h4>
        </div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
          {thread.author} · {formatTime(thread.createdAt)} · {thread.views} צפיות · {thread.replies.length} תגובות
        </div>
      </div>
      {lastReply && (
        <div style={{ textAlign: 'left', minWidth: 120 }}>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>תגובה אחרונה</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{lastReply.author}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>{formatTime(lastReply.createdAt)}</div>
        </div>
      )}
    </div>
  );
}
