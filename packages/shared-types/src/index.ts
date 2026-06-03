// ===== User types =====
export interface User {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
  subscriptionTier: 'free' | 'premium' | 'pro' | 'enterprise';
  subscriptionExpiresAt?: Date;
}

// ===== Cognitive Profile =====
export interface CognitiveProfile {
  userId: string;
  lpi: LPIScores;
  baseline: BaselineScores;
  weaknesses: CognitiveDomain[];
  strengths: CognitiveDomain[];
  lastAssessmentAt: Date;
}

export interface LPIScores {
  memory: number;
  attention: number;
  speed: number;
  flexibility: number;
  problemSolving: number;
  language: number;
  overall: number;
}

export type CognitiveDomain =
  | 'memory'
  | 'attention'
  | 'speed'
  | 'flexibility'
  | 'problemSolving'
  | 'language';

export interface BaselineScores {
  memory: number;
  attention: number;
  speed: number;
  flexibility: number;
  problemSolving: number;
  language: number;
}

// ===== Game types =====
export interface GameResult {
  id: string;
  userId: string;
  gameId: string;
  sessionId: string;
  score: number;
  accuracy: number;
  reactionTimeMs: number;
  difficultyLevel: number;
  durationSeconds: number;
  cognitiveDomains: CognitiveDomain[];
  timestamp: Date;
  rawData?: Record<string, unknown>;
}

export interface GameSession {
  id: string;
  userId: string;
  gameId: string;
  startedAt: Date;
  endedAt?: Date;
  results: GameResult[];
  status: 'active' | 'completed' | 'abandoned';
}

// ===== Adaptive Engine =====
export interface DifficultyState {
  gameId: string;
  userId: string;
  currentElo: number;
  confidenceInterval: number;
  lastUpdated: Date;
}

export interface TrainingPlan {
  userId: string;
  date: string;
  exercises: PlannedExercise[];
  estimatedDurationMinutes: number;
  targetDomains: CognitiveDomain[];
}

export interface PlannedExercise {
  gameId: string;
  targetDifficulty: number;
  targetDuration: number;
  targetDomain: CognitiveDomain;
}

// ===== AI Coach =====
export interface AICoachMessage {
  id: string;
  userId: string;
  sessionId?: string;
  role: 'system' | 'user' | 'assistant';
  content: string;
  type: 'feedback' | 'tip' | 'motivation' | 'insight';
  timestamp: Date;
}

export interface CoachInsight {
  userId: string;
  period: 'session' | 'daily' | 'weekly' | 'monthly';
  summary: string;
  recommendations: string[];
  strengthAreas: CognitiveDomain[];
  improvementAreas: CognitiveDomain[];
  generatedAt: Date;
}

// ===== Leaderboard =====
export interface LeaderboardEntry {
  userId: string;
  displayName: string;
  avatarUrl?: string;
  score: number;
  rank: number;
  isCurrentUser: boolean;
}

// ===== Achievement =====
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: AchievementCondition;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  xpReward: number;
}

export interface AchievementCondition {
  type: 'games_played' | 'streak_days' | 'score_threshold' | 'domain_master' | 'time_invested';
  threshold: number;
  gameId?: string;
  domain?: CognitiveDomain;
}

export interface UserAchievement {
  userId: string;
  achievementId: string;
  unlockedAt: Date;
}

// ===== Subscription / Payment =====
export interface Subscription {
  userId: string;
  tier: 'free' | 'premium' | 'pro' | 'enterprise';
  status: 'active' | 'cancelled' | 'past_due' | 'trialing';
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
}

// ===== Notification =====
export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: 'training_reminder' | 'streak_warning' | 'achievement' | 'coach_tip' | 'system';
  read: boolean;
  actionUrl?: string;
  createdAt: Date;
}

// ===== Analytics Events =====
export interface AnalyticsEvent {
  eventType: string;
  userId: string;
  sessionId?: string;
  properties: Record<string, unknown>;
  timestamp: Date;
}

// ===== API Response wrapper =====
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
  meta?: {
    page?: number;
    pageSize?: number;
    total?: number;
  };
}

// ===== Pagination =====
export interface PaginationParams {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
