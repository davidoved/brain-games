import { useState } from 'react';
import { useMultiplayer } from '../hooks/useMultiplayer.js';

const GAME_TYPES = [
  { id: 'reaction-duel', name: 'דו-קרב תגובה', icon: '⚡', desc: 'מי לוחץ ראשון', rounds: 5 },
  { id: 'memory-race', name: 'מרוץ זיכרון', icon: '🧠', desc: 'זכור את המיקומים', rounds: 8 },
  { id: 'math-battle', name: 'קרב מתמטי', icon: '🔢', desc: 'פתור מהר יותר', rounds: 10 },
  { id: 'stroop-challenge', name: 'אתגר סטרופ', icon: '🎨', desc: 'זהה את הצבע', rounds: 10 },
];

export default function MultiplayerPage() {
  const mp = useMultiplayer();
  const [playerName, setPlayerName] = useState('שחקן');
  const [joinRoomId, setJoinRoomId] = useState('');
  const [selectedGame, setSelectedGame] = useState('reaction-duel');

  if (!mp.connected) {
    return (
      <div style={{ maxWidth: 500, margin: '0 auto', padding: '80px 24px', textAlign: 'center', color: '#fff' }}>
        <div style={{ fontSize: 48, marginBottom: 20 }}>🎮</div>
        <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>משחק רשת</h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 24 }}>
          התחרה נגד שחקנים אמיתיים בזמן אמת
        </p>
        <input
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value.slice(0, 15))}
          placeholder="שם השחקן"
          style={{
            width: '100%',
            padding: 12,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 12,
            color: '#fff',
            fontSize: 14,
            marginBottom: 16,
            textAlign: 'center',
          }}
        />
        <button
          onClick={() => mp.createRoom(selectedGame, playerName, '👤')}
          style={{
            width: '100%',
            padding: 16,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            border: 'none',
            borderRadius: 14,
            color: '#fff',
            fontSize: 16,
            fontWeight: 700,
            cursor: 'pointer',
            marginBottom: 12,
          }}
        >
          התחל משחק
        </button>
        <div style={{ display: 'flex', gap: 10 }}>
          <input
            value={joinRoomId}
            onChange={(e) => setJoinRoomId(e.target.value)}
            placeholder="קוד חדר"
            style={{
              flex: 1,
              padding: 12,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 12,
              color: '#fff',
              fontSize: 14,
              textAlign: 'center',
            }}
          />
          <button
            onClick={() => mp.joinRoom(joinRoomId, playerName, '👤')}
            style={{
              padding: '12px 24px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 12,
              color: '#fff',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            הצטרף
          </button>
        </div>
        {mp.error && (
          <div style={{ marginTop: 12, color: '#ef4444', fontSize: 13 }}>{mp.error}</div>
        )}
      </div>
    );
  }

  // Waiting room
  if (mp.status === 'waiting') {
    return (
      <div style={{ maxWidth: 600, margin: '0 auto', padding: '40px 24px', textAlign: 'center', color: '#fff' }}>
        <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>חדר המתנה</h2>
        <div style={{
          background: 'rgba(15,15,26,0.6)',
          borderRadius: 16,
          padding: 20,
          border: '1px solid rgba(255,255,255,0.06)',
          marginBottom: 20,
        }}>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginBottom: 8 }}>קוד חדר</div>
          <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: 4, color: '#818cf8', fontFamily: 'monospace' }}>
            {mp.roomId}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
          {mp.players.map((p) => (
            <div key={p.playerId} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: 14,
              background: 'rgba(255,255,255,0.03)',
              borderRadius: 12,
              border: p.playerId === mp.playerId ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent',
            }}>
              <span style={{ fontSize: 24 }}>{p.avatar}</span>
              <span style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</span>
              <span style={{ marginRight: 'auto', fontSize: 12, color: p.ready ? '#10b981' : 'rgba(255,255,255,0.3)' }}>
                {p.ready ? '✓ מוכן' : 'מחכה...'}
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={mp.setReady}
          disabled={mp.players.find((p) => p.playerId === mp.playerId)?.ready}
          style={{
            padding: '14px 40px',
            background: mp.players.find((p) => p.playerId === mp.playerId)?.ready
              ? '#10b981'
              : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            border: 'none',
            borderRadius: 14,
            color: '#fff',
            fontSize: 16,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {mp.players.find((p) => p.playerId === mp.playerId)?.ready ? '✓ מוכן' : 'אני מוכן'}
        </button>
      </div>
    );
  }

  // Countdown
  if (mp.status === 'countdown') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', color: '#fff' }}>
        <div style={{ fontSize: 100, fontWeight: 800, color: '#6366f1', animation: 'pulse 1s infinite' }}>
          {mp.countdown > 0 ? mp.countdown : 'GO!'}
        </div>
      </div>
    );
  }

  // Playing - simplified game UI
  if (mp.status === 'playing') {
    return (
      <div style={{ maxWidth: 600, margin: '0 auto', padding: '32px 24px', color: '#fff', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 40, marginBottom: 24 }}>
          {mp.scores.map((s) => (
            <div key={s.playerId} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24 }}>{s.avatar}</div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: s.playerId === mp.playerId ? '#6366f1' : '#fff' }}>
                {s.score}
              </div>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>
          סיבוב {mp.round} / {mp.totalRounds}
        </div>

        {mp.question && (
          <div style={{
            background: 'rgba(15,15,26,0.8)',
            borderRadius: 20,
            padding: 40,
            border: '1px solid rgba(255,255,255,0.06)',
            minHeight: 200,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {mp.question.type === 'reaction' && (
              <div>
                {!mp.question.signal ? (
                  <div style={{ fontSize: 18, color: 'rgba(255,255,255,0.5)' }}>המתן לאות...</div>
                ) : (
                  <button
                    onClick={() => mp.submitAnswer('click', Date.now() - mp.question.signalTime)}
                    style={{
                      width: 200,
                      height: 200,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #ef4444, #f59e0b)',
                      border: 'none',
                      color: '#fff',
                      fontSize: 24,
                      fontWeight: 800,
                      cursor: 'pointer',
                      animation: 'pulse 0.3s',
                    }}
                  >
                    לחץ!
                  </button>
                )}
              </div>
            )}

            {mp.question.type === 'math' && (
              <div>
                <div style={{ fontSize: 36, fontWeight: 800, marginBottom: 24 }}>{mp.question.question}</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, maxWidth: 300, margin: '0 auto' }}>
                  {mp.question.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => mp.submitAnswer(opt)}
                      style={{
                        padding: 16,
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 12,
                        color: '#fff',
                        fontSize: 18,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Finished
  if (mp.status === 'finished') {
    return (
      <div style={{ maxWidth: 600, margin: '0 auto', padding: '40px 24px', textAlign: 'center', color: '#fff' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🏆</div>
        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 24 }}>המשחק הסתיים!</h2>

        {mp.winner && (
          <div style={{
            background: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(236,72,153,0.1))',
            borderRadius: 16,
            padding: 20,
            marginBottom: 24,
            border: '1px solid rgba(245,158,11,0.2)',
          }}>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>מנצח</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#f59e0b' }}>{mp.winner.name}</div>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
          {mp.scores.sort((a, b) => b.score - a.score).map((s, i) => (
            <div key={s.playerId} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: 14,
              background: i === 0 ? 'rgba(245,158,11,0.05)' : 'rgba(255,255,255,0.03)',
              borderRadius: 12,
              border: i === 0 ? '1px solid rgba(245,158,11,0.15)' : '1px solid transparent',
            }}>
              <span style={{ fontSize: 20 }}>{i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</span>
              <span style={{ fontSize: 24 }}>{s.avatar}</span>
              <span style={{ fontSize: 14, fontWeight: 600, flex: 1 }}>{s.name}</span>
              <span style={{ fontSize: 20, fontWeight: 800, color: i === 0 ? '#f59e0b' : '#fff' }}>{s.score}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => mp.disconnect()}
          style={{
            padding: '14px 40px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            border: 'none',
            borderRadius: 14,
            color: '#fff',
            fontSize: 16,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          משחק חדש
        </button>
      </div>
    );
  }

  return null;
}
