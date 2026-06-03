/**
 * Elo-based difficulty scaling for cognitive games.
 * Adapts the standard Elo rating system for single-player difficulty calibration.
 */

export interface EloConfig {
  initialRating: number;
  kFactor: number;
  minRating: number;
  maxRating: number;
}

export const DEFAULT_ELO_CONFIG: EloConfig = {
  initialRating: 400,
  kFactor: 20,
  minRating: 100,
  maxRating: 2000,
};

function expectedScore(ratingDiff: number): number {
  return 1 / (1 + Math.pow(10, ratingDiff / 400));
}

export function calculateEloUpdate(
  playerRating: number,
  difficultyRating: number,
  outcome: 'win' | 'loss' | 'partial',
  partialScore: number = 0.5,
  config: EloConfig = DEFAULT_ELO_CONFIG
): { newPlayerRating: number; newDifficultyRating: number; confidenceDelta: number } {
  const expectedPlayer = expectedScore(difficultyRating - playerRating);
  const expectedDifficulty = expectedScore(playerRating - difficultyRating);

  let actualPlayer: number;
  if (outcome === 'win') actualPlayer = 1;
  else if (outcome === 'loss') actualPlayer = 0;
  else actualPlayer = partialScore;

  const actualDifficulty = 1 - actualPlayer;

  const newPlayerRating = Math.max(
    config.minRating,
    Math.min(config.maxRating, Math.round(playerRating + config.kFactor * (actualPlayer - expectedPlayer)))
  );

  const newDifficultyRating = Math.max(
    config.minRating,
    Math.min(config.maxRating, Math.round(difficultyRating + config.kFactor * (actualDifficulty - expectedDifficulty)))
  );

  const confidenceDelta = Math.abs(actualPlayer - expectedPlayer);

  return { newPlayerRating, newDifficultyRating, confidenceDelta };
}

export function getDifficultyLevel(eloRating: number, maxLevels: number = 100): number {
  const normalized =
    (eloRating - DEFAULT_ELO_CONFIG.minRating) /
    (DEFAULT_ELO_CONFIG.maxRating - DEFAULT_ELO_CONFIG.minRating);
  return Math.max(1, Math.min(maxLevels, Math.round(normalized * maxLevels)));
}
