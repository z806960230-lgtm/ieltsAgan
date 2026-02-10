export interface Topic {
  id: string;
  category: 'Part 1' | 'Part 2' | 'Part 3';
  title: string;
  question: string;
  isCustom?: boolean;
}

export interface ScoreDetail {
  score: number;
  feedback: string;
}

export interface AssessmentResult {
  overallBand: number;
  transcript: string;
  fluency: ScoreDetail;
  lexical: ScoreDetail;
  grammar: ScoreDetail;
  pronunciation: ScoreDetail;
  generalSuggestions: string[];
}

export enum AppMode {
  HOME = 'HOME',
  RECORDING = 'RECORDING',
  EVALUATING = 'EVALUATING',
  RESULT = 'RESULT'
}