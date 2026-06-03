import { ClickHouse } from 'clickhouse';
import { env } from '../config/env.js';

export const clickhouse = new ClickHouse({
  url: env.CLICKHOUSE_URL,
  config: {
    database: env.CLICKHOUSE_DB,
  },
  reqParams: {
    headers: {
      'X-ClickHouse-User': env.CLICKHOUSE_USER,
      'X-ClickHouse-Key': env.CLICKHOUSE_PASSWORD,
    },
  },
});

export async function initAnalyticsDB() {
  // Events table for time-series analytics
  await clickhouse.query(`
    CREATE TABLE IF NOT EXISTS events (
      event_id UUID,
      user_id UUID,
      event_type LowCardinality(String),
      session_id String,
      properties String,
      timestamp DateTime64(3),
      device_type LowCardinality(String),
      os LowCardinality(String),
      app_version String
    )
    ENGINE = MergeTree()
    ORDER BY (timestamp, user_id, event_type)
    PARTITION BY toYYYYMM(timestamp)
  `).toPromise();

  // Game results table
  await clickhouse.query(`
    CREATE TABLE IF NOT EXISTS game_results (
      result_id UUID,
      user_id UUID,
      game_id LowCardinality(String),
      session_id String,
      score Int32,
      accuracy Float64,
      reaction_time_ms Int32,
      difficulty_level Int16,
      duration_seconds Int16,
      cognitive_domain LowCardinality(String),
      timestamp DateTime64(3)
    )
    ENGINE = MergeTree()
    ORDER BY (timestamp, user_id, game_id)
    PARTITION BY toYYYYMM(timestamp)
  `).toPromise();

  // Aggregated LPI scores
  await clickhouse.query(`
    CREATE TABLE IF NOT EXISTS lpi_scores (
      user_id UUID,
      memory Float64,
      attention Float64,
      speed Float64,
      flexibility Float64,
      problem_solving Float64,
      language Float64,
      overall Float64,
      calculated_at DateTime64(3)
    )
    ENGINE = ReplacingMergeTree(calculated_at)
    ORDER BY user_id
  `).toPromise();

  console.log('[ClickHouse] Analytics tables initialized');
}
