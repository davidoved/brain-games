import { useState, useEffect, useCallback, useRef } from 'react';

const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#3b82f6', '#8b5cf6'];
const PEGS = 3;
const MAX_BALLS = 5;

function generateLevel(difficulty) {
  const numBalls = Math.min(MAX_BALLS, Math.max(3, Math.floor(difficulty / 15) + 3));
  const target = Array.from({ length: PEGS }, () => []);
  const current = Array.from({ length: PEGS }, () => []);

  const balls = [];
  for (let i = 0; i < numBalls; i++) {
    balls.push({ id: i, color: COLORS[i % COLORS.length] });
  }

  // Shuffle balls into target
  for (const ball of balls) {
    const peg = Math.floor(Math.random() * PEGS);
    target[peg].push(ball);
  }

  // Derive current from target with random moves
  for (let p = 0; p < PEGS; p++) {
    current[p] = [...target[p]];
  }

  const moves = Math.min(Math.floor(difficulty / 10) + 1, 8);
  for (let m = 0; m < moves; m++) {
    const from = Math.floor(Math.random() * PEGS);
    const to = Math.floor(Math.random() * PEGS);
    if (from !== to && current[from].length > 0) {
      const ball = current[from].pop();
      current[to].push(ball);
    }
  }

  // Calculate minimum moves (simplified)
  const minMoves = moves;

  return { target, current, minMoves, numBalls };
}

function arraysEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

export default function TowerOfLondonGame() {
  const [difficulty, setDifficulty] = useState(1);
  const [level, setLevel] = useState(null);
  const [selectedPeg, setSelectedPeg] = useState(null);
  const [moves, setMoves] = useState(0);
  const [status, setStatus] = useState('ready'); // ready, playing, completed
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [totalScore, setTotalScore] = useState(0);
  const [round, setRound] = useState(1);
  const timerRef = useRef(null);

  const initLevel = useCallback(() => {
    const lvl = generateLevel(difficulty);
    setLevel(lvl);
    setSelectedPeg(null);
    setMoves(0);
    setStatus('ready');
    setTimeLeft(60);
    setScore(0);
  }, [difficulty]);

  useEffect(() => {
    initLevel();
  }, [initLevel]);

  useEffect(() => {
    if (status === 'playing' && timeLeft > 0) {
      timerRef.current = setTimeout(() => setTimeLeft(t => t - 1), 1000);
      return () => clearTimeout(timerRef.current);
    }
    if (timeLeft === 0 && status === 'playing') {
      setStatus('completed');
    }
  }, [status, timeLeft]);

  const startGame = () => {
    setStatus('playing');
  };

  const handlePegClick = (pegIndex) => {
    if (status !== 'playing') return;

    if (selectedPeg === null) {
      if (level.current[pegIndex].length > 0) {
        setSelectedPeg(pegIndex);
      }
    } else if (selectedPeg === pegIndex) {
      setSelectedPeg(null);
    } else {
      const newCurrent = level.current.map(p => [...p]);
      const ball = newCurrent[selectedPeg].pop();
      newCurrent[pegIndex].push(ball);
      setLevel({ ...level, current: newCurrent });
      setSelectedPeg(null);
      setMoves(m => m + 1);

      if (arraysEqual(newCurrent, level.target)) {
        const roundScore = Math.max(100, 1000 - (moves * 50) - ((60 - timeLeft) * 10));
        setScore(roundScore);
        setTotalScore(ts => ts + roundScore);
        setStatus('completed');
      }
    }
  };

  const nextLevel = () => {
    const newDiff = Math.min(100, difficulty + (score > 700 ? 5 : score > 400 ? 3 : 1));
    setDifficulty(newDiff);
    setRound(r => r + 1);
    initLevel();
  };

  if (!level) return <div style={{ color: '#fff', padding: 40 }}>טוען...</div>;

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '24px 16px', color: '#fff' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>מגדל לונדון</h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>
          העבר את הכדורים כדי להתאים למצב היעד · כמה פחות מהלכים = יותר נקודות
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#6366f1' }}>{round}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>שלב</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#ec4899' }}>{moves}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>מהלכים</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#10b981' }}>{timeLeft}s</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>זמן</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#f59e0b' }}>{totalScore}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>ניקוד</div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 40, marginBottom: 32, flexWrap: 'wrap' }}>
        {/* Target state */}
        <div>
          <div style={{ textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 8, fontWeight: 600 }}>
            מצב יעד
          </div>
          <div style={{ display: 'flex', gap: 12, padding: 16, background: 'rgba(255,255,255,0.03)', borderRadius: 16, border: '1px solid rgba(255,255,255,0.06)' }}>
            {level.target.map((peg, pi) => (
              <Peg key={`t-${pi}`} balls={peg} isSelected={false} onClick={() => {}} />
            ))}
          </div>
        </div>

        {/* Current state */}
        <div>
          <div style={{ textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 8, fontWeight: 600 }}>
            המצב הנוכחי
          </div>
          <div style={{ display: 'flex', gap: 12, padding: 16, background: 'rgba(255,255,255,0.03)', borderRadius: 16, border: '1px solid rgba(99,102,241,0.2)' }}>
            {level.current.map((peg, pi) => (
              <Peg
                key={`c-${pi}`}
                balls={peg}
                isSelected={selectedPeg === pi}
                onClick={() => handlePegClick(pi)}
              />
            ))}
          </div>
        </div>
      </div>

      {status === 'ready' && (
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={startGame}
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
            התחל שלב
          </button>
        </div>
      )}

      {status === 'completed' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: '#10b981', marginBottom: 12 }}>
            {score > 0 ? `מעולה! +${score} נקודות` : 'הזמן נגמר'}
          </div>
          <button
            onClick={nextLevel}
            style={{
              padding: '14px 40px',
              background: 'linear-gradient(135deg, #10b981, #059669)',
              border: 'none',
              borderRadius: 14,
              color: '#fff',
              fontSize: 16,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            שלב הבא
          </button>
        </div>
      )}

      <div style={{ marginTop: 24, textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
        תחום: פתרון בעיות · תכנון · קושי: {difficulty}
      </div>
    </div>
  );
}

function Peg({ balls, isSelected, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        width: 56,
        height: 140,
        display: 'flex',
        flexDirection: 'column-reverse',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 4,
        padding: '8px 4px',
        background: isSelected ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255,255,255,0.02)',
        borderRadius: 12,
        border: isSelected ? '2px solid #6366f1' : '2px solid transparent',
        cursor: onClick ? 'pointer' : 'default',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          bottom: 8,
          width: 40,
          height: 4,
          borderRadius: 2,
          background: 'rgba(255,255,255,0.1)',
        }}
      />
      {balls.map((ball) => (
        <div
          key={ball.id}
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: ball.color,
            boxShadow: `0 0 12px ${ball.color}40`,
            transition: 'transform 0.2s',
          }}
        />
      ))}
    </div>
  );
}
