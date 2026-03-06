export type ScoreDimension =
  | 'riskScore'
  | 'timeCommitment'
  | 'knowledgeLevel'
  | 'capitalLevel'
  | 'patience'
  | 'incomeGoal';

export type UserProfile = Record<ScoreDimension, number>;

export interface AnswerOption {
  id: string;
  label: string;
  description?: string;
  scores: Partial<UserProfile>;
}

export interface Question {
  id: string;
  category: string;
  question: string;
  options: AnswerOption[];
}

export type TimeHorizon = '短期' | '中期' | '長期';

export type RiskLevel = '低' | '中' | '高' | '非常に高い';

export interface InvestmentType {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  riskLevel: RiskLevel;
  timeHorizon: TimeHorizon[];
  idealProfile: UserProfile;
  weights: Partial<Record<ScoreDimension, number>>;
  pros: string[];
  cons: string[];
  icon: string;
}

export interface Recommendation {
  investmentType: InvestmentType;
  matchPercentage: number;
  explanation: string;
  primaryReasons: string[];
}

export interface QuizState {
  currentStep: number;
  answers: Record<string, string>;
  isComplete: boolean;
}
