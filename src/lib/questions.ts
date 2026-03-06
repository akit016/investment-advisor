import { Question } from './types';

export const questions: Question[] = [
  {
    id: 'q1',
    category: 'リスク許容度',
    question: '投資で損失が出た場合、どの程度まで耐えられますか？',
    options: [
      {
        id: 'q1-a',
        label: '損失は絶対に避けたい',
        description: '元本保証を重視したい',
        scores: { riskScore: 10, patience: 70, incomeGoal: 70 },
      },
      {
        id: 'q1-b',
        label: '5〜10%程度の損失なら許容できる',
        description: '多少のリスクは受け入れられる',
        scores: { riskScore: 35, patience: 60, incomeGoal: 50 },
      },
      {
        id: 'q1-c',
        label: '20〜30%の損失も投資の一部と考える',
        description: 'リスクとリターンのバランスを重視',
        scores: { riskScore: 65, patience: 50, incomeGoal: 35 },
      },
      {
        id: 'q1-d',
        label: '50%以上の損失も覚悟できる',
        description: '大きなリターンを狙いたい',
        scores: { riskScore: 90, patience: 35, incomeGoal: 20 },
      },
    ],
  },
  {
    id: 'q2',
    category: '投資経験',
    question: '投資経験はどのくらいありますか？',
    options: [
      {
        id: 'q2-a',
        label: '全くの初心者',
        description: '投資したことがない',
        scores: { knowledgeLevel: 10, riskScore: 15, timeCommitment: 20 },
      },
      {
        id: 'q2-b',
        label: '少し経験あり（1〜2年）',
        description: '投資信託や積立などの経験がある',
        scores: { knowledgeLevel: 35, riskScore: 35, timeCommitment: 35 },
      },
      {
        id: 'q2-c',
        label: '中級者（3〜5年）',
        description: '複数の商品を運用している',
        scores: { knowledgeLevel: 60, riskScore: 55, timeCommitment: 55 },
      },
      {
        id: 'q2-d',
        label: '上級者（5年以上）',
        description: 'デリバティブや個別銘柄分析もできる',
        scores: { knowledgeLevel: 90, riskScore: 70, timeCommitment: 75 },
      },
    ],
  },
  {
    id: 'q3',
    category: '投資可能額',
    question: '毎月の投資に回せる金額はどのくらいですか？',
    options: [
      {
        id: 'q3-a',
        label: '1万円未満',
        scores: { capitalLevel: 10, riskScore: 15 },
      },
      {
        id: 'q3-b',
        label: '1万〜5万円',
        scores: { capitalLevel: 35, riskScore: 30 },
      },
      {
        id: 'q3-c',
        label: '5万〜20万円',
        scores: { capitalLevel: 65, riskScore: 45 },
      },
      {
        id: 'q3-d',
        label: '20万〜50万円',
        scores: { capitalLevel: 80, riskScore: 55 },
      },
      {
        id: 'q3-e',
        label: '50万円以上',
        scores: { capitalLevel: 95, riskScore: 65 },
      },
    ],
  },
  {
    id: 'q4',
    category: '投資にかけられる時間',
    question: '投資の情報収集や管理にどのくらい時間をかけられますか？',
    options: [
      {
        id: 'q4-a',
        label: 'ほとんど時間をかけたくない',
        description: '月1回程度の確認',
        scores: { timeCommitment: 10, patience: 75 },
      },
      {
        id: 'q4-b',
        label: '週に1〜2時間程度',
        scores: { timeCommitment: 35, patience: 60 },
      },
      {
        id: 'q4-c',
        label: '毎日30分〜1時間は確認したい',
        scores: { timeCommitment: 65, patience: 40 },
      },
      {
        id: 'q4-d',
        label: '毎日数時間、積極的に取り組みたい',
        scores: { timeCommitment: 90, patience: 25 },
      },
    ],
  },
  {
    id: 'q5',
    category: '投資目的',
    question: '投資の主な目的は何ですか？',
    options: [
      {
        id: 'q5-a',
        label: '老後の資金準備',
        description: '将来に備えてコツコツ貯めたい',
        scores: { patience: 85, incomeGoal: 40, riskScore: 20 },
      },
      {
        id: 'q5-b',
        label: '資産を大きく増やしたい',
        description: '積極的にリターンを追求',
        scores: { patience: 40, incomeGoal: 20, riskScore: 75 },
      },
      {
        id: 'q5-c',
        label: '安定した副収入がほしい',
        description: '配当や利息で定期的な収入を',
        scores: { patience: 65, incomeGoal: 90, riskScore: 35 },
      },
      {
        id: 'q5-d',
        label: '投資スキルを身につけたい',
        description: '経験を積んで学びたい',
        scores: { patience: 50, incomeGoal: 30, knowledgeLevel: 50, timeCommitment: 60 },
      },
      {
        id: 'q5-e',
        label: '短期間で利益を出したい',
        description: 'トレードで積極的に稼ぎたい',
        scores: { patience: 15, incomeGoal: 30, riskScore: 85, timeCommitment: 80 },
      },
    ],
  },
  {
    id: 'q6',
    category: '年齢層',
    question: 'あなたの年齢層を教えてください',
    options: [
      {
        id: 'q6-a',
        label: '20代',
        scores: { patience: 80, riskScore: 60, capitalLevel: 25 },
      },
      {
        id: 'q6-b',
        label: '30代',
        scores: { patience: 75, riskScore: 50, capitalLevel: 50 },
      },
      {
        id: 'q6-c',
        label: '40代',
        scores: { patience: 60, riskScore: 40, capitalLevel: 65 },
      },
      {
        id: 'q6-d',
        label: '50代',
        scores: { patience: 45, riskScore: 30, capitalLevel: 70, incomeGoal: 65 },
      },
      {
        id: 'q6-e',
        label: '60代以上',
        scores: { patience: 35, riskScore: 20, capitalLevel: 60, incomeGoal: 80 },
      },
    ],
  },
  {
    id: 'q7',
    category: '性格特性',
    question: 'あなたの性格に近いのはどれですか？',
    options: [
      {
        id: 'q7-a',
        label: '慎重派',
        description: 'データを分析してから決断する',
        scores: { patience: 70, knowledgeLevel: 60, timeCommitment: 55, riskScore: 30 },
      },
      {
        id: 'q7-b',
        label: '直感派',
        description: 'ひらめきや感覚を大切にする',
        scores: { patience: 45, riskScore: 55, timeCommitment: 40 },
      },
      {
        id: 'q7-c',
        label: 'コツコツ派',
        description: '地道に積み上げるのが好き',
        scores: { patience: 85, incomeGoal: 65, riskScore: 25, timeCommitment: 30 },
      },
      {
        id: 'q7-d',
        label: 'チャレンジ派',
        description: 'リスクを取って大きく勝ちたい',
        scores: { riskScore: 80, patience: 25, timeCommitment: 70 },
      },
    ],
  },
];
