import { GameResult, CognitiveDomain } from '@da-brain/shared-types';

export interface GameConfig {
  id: string;
  name: string;
  description: string;
  cognitiveDomains: CognitiveDomain[];
  minDurationSeconds: number;
  maxDurationSeconds: number;
  difficultyRange: { min: number; max: number };
  supportsAdaptiveDifficulty: boolean;
  requiresAudio: boolean;
}

export interface GameState {
  status: 'idle' | 'ready' | 'playing' | 'paused' | 'completed';
  currentDifficulty: number;
  score: number;
  startTime?: Date;
  endTime?: Date;
  trials: Trial[];
}

export interface Trial {
  id: string;
  difficulty: number;
  stimulus: unknown;
  expectedResponse: unknown;
  userResponse?: unknown;
  reactionTimeMs?: number;
  correct: boolean;
  timestamp: Date;
}

export interface TrialResult {
  trial: Trial;
  feedback: 'correct' | 'incorrect' | 'timeout';
  scoreDelta: number;
  nextDifficulty: number;
}

export interface GameEngine {
  config: GameConfig;
  state: GameState;

  init(difficulty: number): void;
  start(): void;
  pause(): void;
  resume(): void;
  end(): GameResult;
  handleInput(input: unknown): TrialResult;
  getCurrentStimulus(): unknown;
}
