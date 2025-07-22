export interface MatchData {
  barriersRemoved: number;
  bioUnits1: number;
  bioUnits2: number;
  bioUnits3: number;
  coopertitionBonus: number; // 0, 15, or 30
  botsHanging: number;
  hangLevels: [number, number, number]; // 0 to 4
}

function hangLevelToMultiplier(level: number): number {
  const lookup = [0.0, 0.125, 0.25, 0.375, 0.5];
  if (level < 0 || level > 4) throw new Error("Hang level must be between 0 and 4");
  return lookup[level];
}

function calculateRegionalProtectionMultiplier(hangLevels: [number, number, number]): number {
  return hangLevels.reduce((sum, level) => sum + hangLevelToMultiplier(level), 0);
}

function calculateDistributionFactor(b1: number, b2: number, b3: number, barrierLeftInEcosystem = false): number {
  if (barrierLeftInEcosystem) return 0.5;

  const mean = (b1 + b2 + b3) / 3;
  const variance = ((b1 - mean) ** 2 + (b2 - mean) ** 2 + (b3 - mean) ** 2) / 3;
  const stdDev = Math.sqrt(variance);

  if (stdDev <= 1) return 1.0;
  if (stdDev < 10) return 0.6;
  return 0.5;
}

export function calculatePoints(md: MatchData, barrierLeftInEcosystem = false): number {
  const biodiversityTotal = md.bioUnits1 + md.bioUnits2 + md.bioUnits3;
  const distributionFactor = calculateDistributionFactor(md.bioUnits1, md.bioUnits2, md.bioUnits3, barrierLeftInEcosystem);
  const biodiversityPoints = biodiversityTotal * distributionFactor;

  const rawPoints = md.barriersRemoved + biodiversityPoints;
  const protectedPoints = rawPoints * calculateRegionalProtectionMultiplier(md.hangLevels);

  return protectedPoints + md.coopertitionBonus;
}
