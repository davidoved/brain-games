import { createServer } from 'http';
import { Server } from 'socket.io';
import { v4 as uuidv4 } from 'uuid';

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: { origin: '*', methods: ['GET', 'POST'] },
  transports: ['websocket', 'polling'],
});

interface Player {
  id: string;
  socketId: string;
  name: string;
  avatar: string;
  rating: number;
  ready: boolean;
  score: number;
  currentAnswer?: any;
  reactionTime?: number;
}

interface Room {
  id: string;
  gameType: string;
  players: Map<string, Player>;
  status: 'waiting' | 'countdown' | 'playing' | 'finished';
  round: number;
  totalRounds: number;
  currentQuestion?: any;
  countdown?: number;
  winner?: string;
}

const rooms = new Map<string, Room>();
const playerRooms = new Map<string, string>();

const GAME_CONFIGS: Record<string, { rounds: number; roundDuration: number }> = {
  'reaction-duel': { rounds: 5, roundDuration: 3000 },
  'memory-race': { rounds: 8, roundDuration: 5000 },
  'math-battle': { rounds: 10, roundDuration: 10000 },
  'stroop-challenge': { rounds: 10, roundDuration: 8000 },
};

function generateQuestion(gameType: string, round: number) {
  const difficulty = 1 + Math.floor(round / 3);

  switch (gameType) {
    case 'reaction-duel':
      return { type: 'reaction', delay: 1000 + Math.random() * 2000, target: 'CLICK!' };

    case 'memory-race':
      const gridSize = 3 + difficulty;
      const positions = Array.from({ length: gridSize * gridSize }, (_, i) => i);
      const shuffled = positions.sort(() => Math.random() - 0.5);
      const targetIndices = shuffled.slice(0, 2 + difficulty);
      return { type: 'memory', gridSize, targets: targetIndices, displayTime: 1500 - difficulty * 100 };

    case 'math-battle':
      const ops = ['+', '-', '*'];
      const op = ops[Math.floor(Math.random() * (difficulty > 2 ? 3 : 2))];
      const a = Math.floor(Math.random() * (10 * difficulty)) + 1;
      const b = Math.floor(Math.random() * (10 * difficulty)) + 1;
      let answer: number;
      switch (op) {
        case '+': answer = a + b; break;
        case '-': answer = a - b; break;
        case '*': answer = a * b; break;
        default: answer = a + b;
      }
      return { type: 'math', question: `${a} ${op} ${b} = ?`, answer, options: generateOptions(answer) };

    case 'stroop-challenge':
      const colors = ['red', 'blue', 'green', 'yellow', 'purple'];
      const colorNames = ['אדום', 'כחול', 'ירוק', 'צהוב', 'סגול'];
      const textIdx = Math.floor(Math.random() * colors.length);
      const colorIdx = Math.floor(Math.random() * colors.length);
      return {
        type: 'stroop',
        text: colorNames[textIdx],
        textColor: colors[colorIdx],
        correctAnswer: colorNames[colorIdx],
        options: colorNames.slice(0, 4),
      };

    default:
      return { type: 'reaction', delay: 1500, target: 'GO!' };
  }
}

function generateOptions(correct: number) {
  const opts = new Set<number>();
  opts.add(correct);
  while (opts.size < 4) {
    const offset = Math.floor(Math.random() * 20) - 10;
    if (offset !== 0) opts.add(correct + offset);
  }
  return Array.from(opts).sort(() => Math.random() - 0.5);
}

function startRound(room: Room) {
  const config = GAME_CONFIGS[room.gameType];
  room.currentQuestion = generateQuestion(room.gameType, room.round);

  room.players.forEach((p) => {
    p.currentAnswer = undefined;
    p.reactionTime = undefined;
  });

  io.to(room.id).emit('round:start', {
    round: room.round,
    totalRounds: config.rounds,
    question: room.currentQuestion,
  });

  if (room.gameType === 'reaction-duel') {
    const delay = room.currentQuestion.delay;
    setTimeout(() => {
      if (rooms.has(room.id) && room.status === 'playing') {
        io.to(room.id).emit('reaction:signal');
        room.countdown = Date.now();
      }
    }, delay);
  } else {
    setTimeout(() => {
      if (rooms.has(room.id) && room.status === 'playing') {
        evaluateRound(room);
      }
    }, config.roundDuration);
  }
}

function evaluateRound(room: Room) {
  const question = room.currentQuestion;
  const results: any[] = [];

  room.players.forEach((player) => {
    let correct = false;
    let points = 0;

    if (question.type === 'reaction') {
      correct = !!player.reactionTime;
      points = correct ? Math.max(100, 500 - player.reactionTime!) : 0;
    } else if (question.type === 'math') {
      correct = player.currentAnswer === question.answer;
      points = correct ? 100 : 0;
    } else if (question.type === 'stroop') {
      correct = player.currentAnswer === question.correctAnswer;
      points = correct ? 100 : 0;
    } else if (question.type === 'memory') {
      correct = Array.isArray(player.currentAnswer) &&
        JSON.stringify(player.currentAnswer.sort()) === JSON.stringify(question.targets.sort());
      points = correct ? 100 + question.targets.length * 20 : 0;
    }

    if (correct) player.score += points;
    results.push({
      playerId: player.id,
      name: player.name,
      correct,
      points,
      reactionTime: player.reactionTime,
      answer: player.currentAnswer,
    });
  });

  io.to(room.id).emit('round:end', { results, scores: getScores(room) });

  const config = GAME_CONFIGS[room.gameType];
  if (room.round >= config.rounds) {
    finishGame(room);
  } else {
    room.round++;
    setTimeout(() => startRound(room), 2000);
  }
}

function finishGame(room: Room) {
  room.status = 'finished';
  const scores = getScores(room);
  const winner = scores.sort((a, b) => b.score - a.score)[0];
  room.winner = winner?.playerId;

  io.to(room.id).emit('game:finished', {
    winner: winner ? { id: winner.playerId, name: winner.name } : null,
    finalScores: scores,
  });

  setTimeout(() => {
    rooms.delete(room.id);
    room.players.forEach((_, socketId) => playerRooms.delete(socketId));
  }, 30000);
}

function getScores(room: Room) {
  return Array.from(room.players.values()).map((p) => ({
    playerId: p.id,
    name: p.name,
    avatar: p.avatar,
    score: p.score,
    ready: p.ready,
  }));
}

function startGame(room: Room) {
  room.status = 'countdown';
  let count = 3;

  const countdownInterval = setInterval(() => {
    if (!rooms.has(room.id)) {
      clearInterval(countdownInterval);
      return;
    }
    io.to(room.id).emit('countdown', { count });
    if (count <= 0) {
      clearInterval(countdownInterval);
      room.status = 'playing';
      room.round = 1;
      startRound(room);
    }
    count--;
  }, 1000);
}

io.on('connection', (socket) => {
  console.log(`[Multiplayer] Client connected: ${socket.id}`);

  socket.on('room:create', ({ gameType, playerName, avatar }) => {
    const roomId = uuidv4().slice(0, 8);
    const playerId = uuidv4();

    const room: Room = {
      id: roomId,
      gameType: gameType || 'reaction-duel',
      players: new Map(),
      status: 'waiting',
      round: 0,
      totalRounds: GAME_CONFIGS[gameType]?.rounds || 5,
    };

    const player: Player = {
      id: playerId,
      socketId: socket.id,
      name: playerName || 'שחקן',
      avatar: avatar || '👤',
      rating: 1200,
      ready: false,
      score: 0,
    };

    room.players.set(socket.id, player);
    rooms.set(roomId, room);
    playerRooms.set(socket.id, roomId);
    socket.join(roomId);

    socket.emit('room:created', { roomId, playerId });
    io.to(roomId).emit('players:update', getScores(room));
  });

  socket.on('room:join', ({ roomId, playerName, avatar }) => {
    const room = rooms.get(roomId);
    if (!room) {
      socket.emit('error', { message: 'חדר לא נמצא' });
      return;
    }
    if (room.players.size >= 2) {
      socket.emit('error', { message: 'החדר מלא' });
      return;
    }
    if (room.status !== 'waiting') {
      socket.emit('error', { message: 'המשחק כבר התחיל' });
      return;
    }

    const playerId = uuidv4();
    const player: Player = {
      id: playerId,
      socketId: socket.id,
      name: playerName || 'שחקן',
      avatar: avatar || '👤',
      rating: 1200,
      ready: false,
      score: 0,
    };

    room.players.set(socket.id, player);
    playerRooms.set(socket.id, roomId);
    socket.join(roomId);

    socket.emit('room:joined', { roomId, playerId });
    io.to(roomId).emit('players:update', getScores(room));
  });

  socket.on('player:ready', () => {
    const roomId = playerRooms.get(socket.id);
    if (!roomId) return;
    const room = rooms.get(roomId);
    if (!room) return;

    const player = room.players.get(socket.id);
    if (player) {
      player.ready = true;
      io.to(roomId).emit('players:update', getScores(room));
    }

    const allReady = Array.from(room.players.values()).every((p) => p.ready);
    if (allReady && room.players.size >= 2) {
      startGame(room);
    }
  });

  socket.on('player:answer', ({ answer, reactionTime }) => {
    const roomId = playerRooms.get(socket.id);
    if (!roomId) return;
    const room = rooms.get(roomId);
    if (!room || room.status !== 'playing') return;

    const player = room.players.get(socket.id);
    if (!player || player.currentAnswer !== undefined) return;

    player.currentAnswer = answer;
    if (reactionTime !== undefined) {
      player.reactionTime = reactionTime;
    }

    if (room.gameType === 'reaction-duel') {
      evaluateRound(room);
    }
  });

  socket.on('disconnect', () => {
    const roomId = playerRooms.get(socket.id);
    if (roomId) {
      const room = rooms.get(roomId);
      if (room) {
        room.players.delete(socket.id);
        if (room.players.size === 0) {
          rooms.delete(roomId);
        } else {
          if (room.status === 'playing') {
            io.to(roomId).emit('player:left', { message: 'שחקן עזב' });
            finishGame(room);
          } else {
            io.to(roomId).emit('players:update', getScores(room));
          }
        }
      }
      playerRooms.delete(socket.id);
    }
    console.log(`[Multiplayer] Client disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 3003;
httpServer.listen(PORT, () => {
  console.log(`[Multiplayer] WebSocket server running on port ${PORT}`);
});
