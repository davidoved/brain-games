import { GameEngine, GameConfig, GameState, TrialResult, Trial } from './types';
import { GameResult } from '@da-brain/shared-types';
import { calculateEloUpdate, getDifficultyLevel } from '@da-brain/cognitive-utils';

export class AdaptiveGameEngine implements GameEngine {
  config: GameConfig;
  state: GameState;

  private trialCount = 0;
  private correctCount = 0;
  private totalReactionTime = 0;

  constructor(config: GameConfig) {
    this.config = config;
    this.state = {
      status: 'idle',
      currentDifficulty: config.difficultyRange.min,
      score: 0,
      trials: [],
    };
  }

  init(difficulty: number): void {
    this.state = {
      status: 'ready',
      currentDifficulty: Math.max(
        this.config.difficultyRange.min,
        Math.min(this.config.difficultyRange.max, difficulty)
      ),
      score: 0,
      trials: [],
    };
    this.trialCount = 0;
    this.correctCount = 0;
    this.totalReactionTime = 0;
  }

  start(): void {
    if (this.state.status === 'ready') {
      this.state.status = 'playing';
      this.state.startTime = new Date();
    }
  }

  pause(): void {
    if (this.state.status === 'playing') {
      this.state.status = 'paused';
    }
  }

  resume(): void {
    if (this.state.status === 'paused') {
      this.state.status = 'playing';
    }
  }

  end(): GameResult {
    this.state.status = 'completed';
    this.state.endTime = new Date();

    const accuracy = this.trialCount > 0 ? this.correctCount / this.trialCount : 0;
    const avgReactionTime = this.trialCount > 0 ? this.totalReactionTime / this.trialCount : 0;
    const duration =
      this.state.startTime && this.state.endTime
        ? (this.state.endTime.getTime() - this.state.startTime.getTime()) / 1000
        : 0;

    return {
      id: `result_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
      userId: '',
      gameId: this.config.id,
      sessionId: '',
      score: this.state.score,
      accuracy,
      reactionTimeMs: avgReactionTime,
      difficultyLevel: getDifficultyLevel(this.state.currentDifficulty),
      durationSeconds: duration,
      cognitiveDomains: this.config.cognitiveDomains,
      timestamp: new Date(),
      rawData: {
        trialCount: this.trialCount,
        correctCount: this.correctCount,
        trials: this.state.trials,
      },
    };
  }

  handleInput(input: unknown): TrialResult {
    throw new Error('handleInput must be implemented by game subclass');
  }

  getCurrentStimulus(): unknown {
    throw new Error('getCurrentStimulus must be implemented by game subclass');
  }

  protected recordTrial(
    stimulus: unknown,
    expectedResponse: unknown,
    userResponse: unknown,
    reactionTimeMs: number
  ): Trial {
    const correct = this.compareResponses(expectedResponse, userResponse);
    const trial: Trial = {
      id: `trial_${++this.trialCount}`,
      difficulty: this.state.currentDifficulty,
      stimulus,
      expectedResponse,
      userResponse,
      reactionTimeMs,
      correct,
      timestamp: new Date(),
    };

    this.state.trials.push(trial);
    if (correct) {
      this.correctCount++;
      this.state.score += this.calculateScore(trial);
    }
    this.totalReactionTime += reactionTimeMs;

    return trial;
  }

  protected calculateScore(trial: Trial): number {
    const difficultyMultiplier = trial.difficulty / 100;
    const speedBonus = Math.max(0, 1 - (trial.reactionTimeMs || 0) / 2000);
    return Math.round(100 * difficultyMultiplier * (1 + speedBonus));
  }

  protected compareResponses(expected: unknown, actual: unknown): boolean {
    return JSON.stringify(expected) === JSON.stringify(actual);
  }

  protected updateDifficulty(lastTrialCorrect: boolean): number {
    if (!this.config.supportsAdaptiveDifficulty) {
      return this.state.currentDifficulty;
    }

    const outcome: 'win' | 'loss' | 'partial' = lastTrialCorrect ? 'win' : 'loss';
    const { newDifficultyRating } = calculateEloUpdate(
      1000,
      this.state.currentDifficulty,
      outcome,
      lastTrialCorrect ? 1 : 0
    );

    this.state.currentDifficulty = Math.max(
      this.config.difficultyRange.min,
      Math.min(this.config.difficultyRange.max, newDifficultyRating)
    );

    return this.state.currentDifficulty;
  }
}
