import { useState, useCallback, useEffect, useRef } from 'react';

const SOCKET_URL = 'http://localhost:3003';

export function useMultiplayer() {
  const socketRef = useRef(null);
  const [connected, setConnected] = useState(false);
  const [roomId, setRoomId] = useState(null);
  const [playerId, setPlayerId] = useState(null);
  const [players, setPlayers] = useState([]);
  const [status, setStatus] = useState('idle');
  const [countdown, setCountdown] = useState(null);
  const [round, setRound] = useState(0);
  const [totalRounds, setTotalRounds] = useState(0);
  const [question, setQuestion] = useState(null);
  const [scores, setScores] = useState([]);
  const [results, setResults] = useState(null);
  const [winner, setWinner] = useState(null);
  const [error, setError] = useState(null);

  const connect = useCallback(async () => {
    if (socketRef.current) return;
    try {
      const { io } = await import('socket.io-client');
      const socket = io(SOCKET_URL, { transports: ['websocket', 'polling'] });
      socketRef.current = socket;

      socket.on('connect', () => setConnected(true));
      socket.on('disconnect', () => setConnected(false));

      socket.on('room:created', ({ roomId, playerId }) => {
        setRoomId(roomId);
        setPlayerId(playerId);
        setStatus('waiting');
        setError(null);
      });

      socket.on('room:joined', ({ roomId, playerId }) => {
        setRoomId(roomId);
        setPlayerId(playerId);
        setStatus('waiting');
        setError(null);
      });

      socket.on('players:update', (players) => {
        setPlayers(players);
      });

      socket.on('countdown', ({ count }) => {
        setStatus('countdown');
        setCountdown(count);
      });

      socket.on('round:start', ({ round, totalRounds, question }) => {
        setStatus('playing');
        setRound(round);
        setTotalRounds(totalRounds);
        setQuestion(question);
        setResults(null);
      });

      socket.on('reaction:signal', () => {
        setQuestion((q) => ({ ...q, signal: true, signalTime: Date.now() }));
      });

      socket.on('round:end', ({ results, scores }) => {
        setResults(results);
        setScores(scores);
      });

      socket.on('game:finished', ({ winner, finalScores }) => {
        setStatus('finished');
        setWinner(winner);
        setScores(finalScores);
      });

      socket.on('error', ({ message }) => {
        setError(message);
      });

      socket.on('player:left', ({ message }) => {
        setError(message);
        setStatus('finished');
      });
    } catch (err) {
      setError('שירות המולטיפלייר לא זמין');
    }
  }, []);

  const disconnect = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
    }
    setConnected(false);
    setRoomId(null);
    setStatus('idle');
  }, []);

  const createRoom = useCallback((gameType, playerName, avatar) => {
    connect();
    setTimeout(() => {
      socketRef.current?.emit('room:create', { gameType, playerName, avatar });
    }, 500);
  }, [connect]);

  const joinRoom = useCallback((roomId, playerName, avatar) => {
    connect();
    setTimeout(() => {
      socketRef.current?.emit('room:join', { roomId, playerName, avatar });
    }, 500);
  }, [connect]);

  const setReady = useCallback(() => {
    socketRef.current?.emit('player:ready');
  }, []);

  const submitAnswer = useCallback((answer, reactionTime) => {
    socketRef.current?.emit('player:answer', { answer, reactionTime });
  }, []);

  useEffect(() => {
    return () => {
      disconnect();
    };
  }, [disconnect]);

  return {
    connected,
    roomId,
    playerId,
    players,
    status,
    countdown,
    round,
    totalRounds,
    question,
    scores,
    results,
    winner,
    error,
    createRoom,
    joinRoom,
    setReady,
    submitAnswer,
    disconnect,
  };
}
