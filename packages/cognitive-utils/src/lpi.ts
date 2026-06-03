/**
 * Lumosity Performance Index (LPI) calculation.
 * Aggregates game performance into standardized cognitive scores.
 */

import { LPIScores, CognitiveDomain, GameResult } from '@da-brain/shared-types';

export interface LPICalculationConfig {
  windowDays: number;
  minGamesPerDomain: number;
  maxGamesForAverage: number;
  decayFactor: number;
}

export const DEFAULT_LPI_CONFIG: LPICalculationConfig = {
  windowDays: 30,
  minGamesPerDomain: 5,
  maxGamesForAverage: 20,
  decayFactor: 0.95,
};

const DOMAIN_GAME_MAP: Record<string, CognitiveDomain[]> = {
  'reaction-game': ['speed', 'attention'],
  'memory-game': ['memory'],
  'stroop-game': ['flexibility', 'attention'],
  'quick-math': ['speed', 'problemSolving'],
  'n-back': ['memory', 'attention'],
  'tower-of-london': ['problemSolving'],
  'wisconsin-card': ['flexibility', 'problemSolving'],
  'sequence-game': ['memory', 'speed'],
  'pattern-game': ['problemSolving', 'flexibility'],
  'grid-recall': ['memory', 'spatial'],
  'aim-trainer': ['speed', 'attention'],
  'number-memory': ['memory'],
  'word-scramble': ['language', 'flexibility'],
};

function normalizeScore(rawScore: number, gameId: string): number {
  const norms: Record<string, { mean: number; std: number }> = {
    'reaction-game': { mean: 350, std: 80 },
    'memory-game': { mean: 75, std: 20 },
    'stroop-game': { mean: 80, std: 15 },
    'quick-math': { mean: 60, std: 20 },
    'n-back': { mean: 70, std: 25 },
    'sequence-game': { mean: 65, std: 20 },
    'pattern-game': { mean: 55, std: 20 },
    'aim-trainer': { mean: 400, std: 100 },
  };
  const norm = norms[gameId] || { mean: 50, std: 20 };
  const zScore = (rawScore - norm.mean) / norm.std;
  return Math.max(0, Math.min(1000, 500 + zScore * 100));
}

function calculateWeightedAverage(scores: number[], decayFactor: number): number {
  if (scores.length === 0) return 500;
  const weights = scores.map((_, i) => Math.pow(decayFactor, scores.length - 1 - i));
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  const weightedSum = scores.reduce((sum, score, i) => sum + score * weights[i], 0);
  return weightedSum / totalWeight;
}

export function calculateLPI(
  results: GameResult[],
  config: LPICalculationConfig = DEFAULT_LPI_CONFIG
): LPIScores {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - config.windowDays);
  const recentResults = results.filter((r) => r.timestamp >= cutoffDate);

  const domainScores: Record<string, number[]> = {
    memory: [],
    attention: [],
    speed: [],
    flexibility: [],
    problemSolving: [],
    language: [],
  };

  for (const result of recentResults) {
    const domains = DOMAIN_GAME_MAP[result.gameId] || ['memory'];
    const normalizedScore = normalizeScore(result.score, result.gameId);
    for (const domain of domains) {
      if (domainScores[domain]) {
        domainScores[domain].push(normalizedScore);
      }
    }
  }

  const lpi: LPIScores = {
    memory: calculateWeightedAverage(domainScores.memory.slice(-config.maxGamesForAverage), config.decayFactor),
    attention: calculateWeightedAverage(domainScores.attention.slice(-config.maxGamesForAverage), config.decayFactor),
    speed: calculateWeightedAverage(domainScores.speed.slice(-config.maxGamesForAverage), config.decayFactor),
    flexibility: calculateWeightedAverage(domainScores.flexibility.slice(-config.maxGamesForAverage), config.decayFactor),
    problemSolving: calculateWeightedAverage(domainScores.problemSolving.slice(-config.maxGamesForAverage), config.decayFactor),
    language: calculateWeightedAverage(domainScores.language.slice(-config.maxGamesForAverage), config.decayFactor),
    overall: 0,
  };

  const validDomains = (Object.keys(domainScores) as CognitiveDomain[]).filter(
    (d) => domainScores[d].length >= config.minGamesPerDomain
  );

  if (validDomains.length > 0) {
    lpi.overall = validDomains.reduce((sum, d) => sum + lpi[d], 0) / validDomains.length;
  } else {
    lpi.overall = 500;
  }

  return lpi;
}

export function calculatePercentile(
  score: number,
  age: number,
  domain: CognitiveDomain
): number {
  const norms: Record<number, Record<string, { mean: number; std: number }>> = {
    25: { memory: { mean: 520, std: 120 }, attention: { mean: 540, std: 110 } },
    35: { memory: { mean: 500, std: 130 }, attention: { mean: 520, std: 120 } },
    45: { memory: { mean: 470, std: 140 }, attention: { mean: 490, std: 130 } },
    55: { memory: { mean: 440, std: 150 }, attention: { mean: 460, std: 140 } },
    65: { memory: { mean: 400, std: 160 }, attention: { mean: 420, std: 150 } },
  };

  const ages = Object.keys(norms).map(Number).sort((a, b) => a - b);
  const nearestAge = ages.find((a) => a >= age) || ages[ages.length - 1] || 35;
  const ageNorms = norms[nearestAge] || norms[35];
  const domainNorm = ageNorms[domain] || { mean: 500, std: 130 };

  const zScore = (score - domainNorm.mean) / domainNorm.std;
  // Approximate erf using Abramowitz & Stegun formula 7.1.26
  const t = 1 / (1 + 0.3275911 * Math.abs(zScore / Math.sqrt(2)));
  const erfApprox = 1 - (0.254829592 * t - 0.284496736 * t * t + 1.421413741 * t * t * t - 1.453152027 * t * t * t * t + 1.061405429 * t * t * t * t * t) * Math.exp(-(zScore / Math.sqrt(2)) * (zScore / Math.sqrt(2)));
  const sign = zScore < 0 ? -1 : 1;
  const percentile = 50 + 50 * sign * erfApprox;
  return Math.max(0, Math.min(100, percentile));
}
