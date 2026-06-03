import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForum } from '../hooks/useForum.js';

export default function ForumThreadPage() {
  const { threadId } = useParams();
  const navigate = useNavigate();
  const { getThreadById, getCategoryById, addReply, likeReply, incrementViews } = useForum();
  const [replyText, setReplyText] = useState('');
  const [likedReplies, setLikedReplies] = useState(new Set());

  const thread = getThreadById(threadId);

  useEffect(() => {
    if (thread) {
      incrementViews(threadId);
    }
  }, [thread, threadId, incrementViews]);

  if (!thread) return <div style={{ color: '#fff', padding: 40 }}>נושא לא נמצא</div>;

  const category = getCategoryById(thread.categoryId);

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

  const handleReply = () => {
    if (!replyText.trim()) return;
    addReply(threadId, replyText);
    setReplyText('');
  };

  const handleLike = (replyId) => {
    if (likedReplies.has(replyId)) return;
    likeReply(threadId, replyId);
    setLikedReplies((prev) => new Set(prev).add(replyId));
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 24px', color: '#fff' }}>
      {/* Breadcrumbs */}
      <div style={{ marginBottom: 20 }}>
        <button
          onClick={() => navigate('/forum')}
          style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', fontSize: 13, cursor: 'pointer' }}
        >
          פורום המוח
        </button>
        <span style={{ color: 'rgba(255,255,255,0.2)', margin: '0 8px' }}>/</span>
        {category && (
          <button
            onClick={() => navigate(`/forum/category/${category.id}`)}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', fontSize: 13, cursor: 'pointer' }}
          >
            {category.name}
          </button>
        )}
      </div>

      {/* Original Post */}
      <div style={{
        background: 'rgba(15,15,26,0.8)',
        borderRadius: 20,
        padding: 28,
        border: '1px solid rgba(255,255,255,0.06)',
        marginBottom: 24,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: category ? category.color + '15' : 'rgba(99,102,241,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 20,
          }}>
            {thread.authorAvatar}
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>{thread.author}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{formatTime(thread.createdAt)} · {thread.views} צפיות</div>
          </div>
          {thread.pinned && (
            <span style={{ marginRight: 'auto', fontSize: 11, background: 'rgba(245,158,11,0.15)', color: '#f59e0b', padding: '3px 10px', borderRadius: 10 }}>
              📌 נעוץ
            </span>
          )}
        </div>

        <h1 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 16px' }}>{thread.title}</h1>

        <div style={{ fontSize: 14, lineHeight: 1.8, color: 'rgba(255,255,255,0.85)', whiteSpace: 'pre-wrap', marginBottom: 16 }}>
          {thread.replies[0]?.content || ''}
        </div>

        {thread.tags.length > 0 && (
          <div style={{ display: 'flex', gap: 8 }}>
            {thread.tags.map((tag) => (
              <span key={tag} style={{ fontSize: 12, background: 'rgba(99,102,241,0.1)', color: '#818cf8', padding: '4px 12px', borderRadius: 10 }}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Replies */}
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 16px', color: 'rgba(255,255,255,0.6)' }}>
          {thread.replies.length - 1} תגובות
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {thread.replies.slice(1).map((reply, idx) => (
            <div
              key={reply.id}
              style={{
                background: 'rgba(15,15,26,0.6)',
                borderRadius: 16,
                padding: 20,
                border: '1px solid rgba(255,255,255,0.04)',
                marginRight: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: 'rgba(99,102,241,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 16,
                }}>
                  {reply.avatar}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{reply.author}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{formatTime(reply.createdAt)}</div>
                </div>
                <span style={{ marginRight: 'auto', fontSize: 11, color: 'rgba(255,255,255,0.2)' }}>
                  #{idx + 1}
                </span>
              </div>
              <p style={{ margin: '0 0 12px', fontSize: 14, lineHeight: 1.7, color: 'rgba(255,255,255,0.85)', whiteSpace: 'pre-wrap' }}>
                {reply.content}
              </p>
              <div style={{ display: 'flex', gap: 12 }}>
                <button
                  onClick={() => handleLike(reply.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: likedReplies.has(reply.id) ? '#ec4899' : 'rgba(255,255,255,0.3)',
                    fontSize: 13,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  {likedReplies.has(reply.id) ? '❤️' : '🤍'} {reply.likes + (likedReplies.has(reply.id) ? 1 : 0)}
                </button>
                <button
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(255,255,255,0.3)',
                    fontSize: 13,
                    cursor: 'pointer',
                  }}
                >
                  ↩️ הגב
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reply Box */}
      <div style={{
        background: 'rgba(15,15,26,0.6)',
        borderRadius: 16,
        padding: 20,
        border: '1px solid rgba(255,255,255,0.06)',
      }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 12px' }}>הגב לנושא</h3>
        <textarea
          value={replyText}
          onChange={(e) => setReplyText(e.target.value.slice(0, 1000))}
          placeholder="כתוב את תגובתך..."
          style={{
            width: '100%',
            minHeight: 100,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 12,
            padding: 14,
            color: '#fff',
            fontSize: 14,
            resize: 'vertical',
            marginBottom: 12,
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>{replyText.length}/1000</span>
          <button
            onClick={handleReply}
            disabled={!replyText.trim()}
            style={{
              padding: '10px 28px',
              background: replyText.trim() ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.08)',
              border: 'none',
              borderRadius: 12,
              color: '#fff',
              fontSize: 14,
              fontWeight: 700,
              cursor: replyText.trim() ? 'pointer' : 'default',
            }}
          >
            שלח תגובה
          </button>
        </div>
      </div>
    </div>
  );
}
