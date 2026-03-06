import {
  ScoreDimension,
  UserProfile,
  Question,
  InvestmentType,
  Recommendation,
} from './types';

const DIMENSIONS: ScoreDimension[] = [
  'riskScore',
  'timeCommitment',
  'knowledgeLevel',
  'capitalLevel',
  'patience',
  'incomeGoal',
];

const DIMENSION_LABELS: Record<ScoreDimension, string> = {
  riskScore: 'リスク許容度',
  timeCommitment: '時間投入度',
  knowledgeLevel: '知識レベル',
  capitalLevel: '資金力',
  patience: '忍耐力',
  incomeGoal: '収入志向',
};

export function computeUserProfile(
  answers: Record<string, string>,
  questions: Question[],
): UserProfile {
  // Collect all contributions per dimension, then average them
  const contributions: Record<ScoreDimension, number[]> = {
    riskScore: [],
    timeCommitment: [],
    knowledgeLevel: [],
    capitalLevel: [],
    patience: [],
    incomeGoal: [],
  };

  for (const [questionId, answerId] of Object.entries(answers)) {
    const question = questions.find((q) => q.id === questionId);
    const option = question?.options.find((o) => o.id === answerId);
    if (option?.scores) {
      for (const [dim, value] of Object.entries(option.scores)) {
        contributions[dim as ScoreDimension].push(value as number);
      }
    }
  }

  const profile = {} as UserProfile;
  for (const key of DIMENSIONS) {
    const values = contributions[key];
    if (values.length > 0) {
      const avg = values.reduce((sum, v) => sum + v, 0) / values.length;
      profile[key] = Math.max(0, Math.min(100, Math.round(avg)));
    } else {
      profile[key] = 50;
    }
  }

  return profile;
}

function scoreInvestmentType(
  userProfile: UserProfile,
  investmentType: InvestmentType,
): number {
  let weightedSum = 0;
  let totalWeight = 0;

  for (const dim of DIMENSIONS) {
    const userVal = userProfile[dim];
    const idealVal = investmentType.idealProfile[dim];
    const weight = investmentType.weights[dim] ?? 1.0;

    const diff = Math.abs(userVal - idealVal);
    const similarity = Math.max(0, 100 - diff);

    weightedSum += similarity * weight;
    totalWeight += weight;
  }

  return Math.round(weightedSum / totalWeight);
}

function generateExplanation(
  userProfile: UserProfile,
  investmentType: InvestmentType,
): string {
  const matchedDims = DIMENSIONS.map((dim) => ({
    dim,
    closeness:
      100 - Math.abs(userProfile[dim] - investmentType.idealProfile[dim]),
    weight: investmentType.weights[dim] ?? 1.0,
  }))
    .sort((a, b) => b.closeness * b.weight - a.closeness * a.weight)
    .slice(0, 2);

  const reasons = matchedDims
    .map((m) => DIMENSION_LABELS[m.dim])
    .join('と');

  return `あなたの${reasons}が、${investmentType.name}に向いています。`;
}

function generateReasons(
  userProfile: UserProfile,
  investmentType: InvestmentType,
): string[] {
  const reasons: string[] = [];

  const sorted = DIMENSIONS.map((dim) => ({
    dim,
    closeness:
      100 - Math.abs(userProfile[dim] - investmentType.idealProfile[dim]),
    weight: investmentType.weights[dim] ?? 1.0,
    userVal: userProfile[dim],
    idealVal: investmentType.idealProfile[dim],
  })).sort((a, b) => b.closeness * b.weight - a.closeness * a.weight);

  for (const item of sorted.slice(0, 3)) {
    const label = DIMENSION_LABELS[item.dim];
    if (item.closeness >= 80) {
      reasons.push(`${label}がこの投資に最適なレベルです`);
    } else if (item.closeness >= 60) {
      reasons.push(`${label}がこの投資に適しています`);
    } else {
      reasons.push(`${label}の面でも一定のマッチがあります`);
    }
  }

  return reasons;
}

export function generateRecommendations(
  userProfile: UserProfile,
  investmentTypes: InvestmentType[],
): Recommendation[] {
  const scored = investmentTypes.map((type) => ({
    investmentType: type,
    matchPercentage: scoreInvestmentType(userProfile, type),
  }));

  scored.sort((a, b) => {
    if (b.matchPercentage !== a.matchPercentage) {
      return b.matchPercentage - a.matchPercentage;
    }
    const riskOrder = { '低': 0, '中': 1, '高': 2, '非常に高い': 3 };
    return (
      riskOrder[a.investmentType.riskLevel] -
      riskOrder[b.investmentType.riskLevel]
    );
  });

  return scored.slice(0, 3).map((item) => ({
    ...item,
    explanation: generateExplanation(userProfile, item.investmentType),
    primaryReasons: generateReasons(userProfile, item.investmentType),
  }));
}
