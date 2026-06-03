import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  integer,
  boolean,
  jsonb,
  text,
  decimal,
  index,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: varchar('password_hash', { length: 255 }).notNull(),
  displayName: varchar('display_name', { length: 100 }).notNull(),
  avatarUrl: varchar('avatar_url', { length: 500 }),
  age: integer('age'),
  country: varchar('country', { length: 10 }),
  subscriptionTier: varchar('subscription_tier', { length: 20 }).notNull().default('free'),
  subscriptionStatus: varchar('subscription_status', { length: 20 }).notNull().default('active'),
  stripeCustomerId: varchar('stripe_customer_id', { length: 255 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const profiles = pgTable('profiles', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  lpiMemory: decimal('lpi_memory', { precision: 6, scale: 2 }).default('500'),
  lpiAttention: decimal('lpi_attention', { precision: 6, scale: 2 }).default('500'),
  lpiSpeed: decimal('lpi_speed', { precision: 6, scale: 2 }).default('500'),
  lpiFlexibility: decimal('lpi_flexibility', { precision: 6, scale: 2 }).default('500'),
  lpiProblemSolving: decimal('lpi_problem_solving', { precision: 6, scale: 2 }).default('500'),
  lpiLanguage: decimal('lpi_language', { precision: 6, scale: 2 }).default('500'),
  lpiOverall: decimal('lpi_overall', { precision: 6, scale: 2 }).default('500'),
  baselineCompleted: boolean('baseline_completed').default(false),
  lastActiveAt: timestamp('last_active_at').defaultNow(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const gameResults = pgTable(
  'game_results',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    gameId: varchar('game_id', { length: 100 }).notNull(),
    sessionId: varchar('session_id', { length: 100 }).notNull(),
    score: integer('score').notNull(),
    accuracy: decimal('accuracy', { precision: 5, scale: 4 }).notNull(),
    reactionTimeMs: decimal('reaction_time_ms', { precision: 10, scale: 2 }),
    difficultyLevel: integer('difficulty_level').notNull(),
    durationSeconds: decimal('duration_seconds', { precision: 10, scale: 2 }),
    cognitiveDomains: jsonb('cognitive_domains').$type<string[]>().default([]),
    rawData: jsonb('raw_data'),
    timestamp: timestamp('timestamp').notNull().defaultNow(),
  },
  (table) => ({
    userIdx: index('game_results_user_id_idx').on(table.userId),
    gameIdx: index('game_results_game_id_idx').on(table.gameId),
    tsIdx: index('game_results_timestamp_idx').on(table.timestamp),
  })
);

export const subscriptions = pgTable('subscriptions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  tier: varchar('tier', { length: 20 }).notNull(),
  status: varchar('status', { length: 20 }).notNull(),
  currentPeriodStart: timestamp('current_period_start'),
  currentPeriodEnd: timestamp('current_period_end'),
  cancelAtPeriodEnd: boolean('cancel_at_period_end').default(false),
  stripeCustomerId: varchar('stripe_customer_id', { length: 255 }),
  stripeSubscriptionId: varchar('stripe_subscription_id', { length: 255 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const achievements = pgTable('achievements', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description').notNull(),
  icon: varchar('icon', { length: 100 }).notNull(),
  conditionType: varchar('condition_type', { length: 50 }).notNull(),
  conditionThreshold: integer('condition_threshold').notNull(),
  rarity: varchar('rarity', { length: 20 }).notNull().default('common'),
  xpReward: integer('xp_reward').default(0),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const userAchievements = pgTable('user_achievements', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  achievementId: uuid('achievement_id').notNull().references(() => achievements.id, { onDelete: 'cascade' }),
  unlockedAt: timestamp('unlocked_at').notNull().defaultNow(),
});

export const notifications = pgTable('notifications', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 200 }).notNull(),
  body: text('body').notNull(),
  type: varchar('type', { length: 50 }).notNull(),
  read: boolean('read').default(false),
  actionUrl: varchar('action_url', { length: 500 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const refreshTokens = pgTable('refresh_tokens', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  tokenHash: varchar('token_hash', { length: 255 }).notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});
