export type Subject = '국어' | '영어' | '수학' | '과학' | '역사';

export interface AnalysisResult {
  topic: string;
  concepts: string[];
  summary: string;
  chapterSummary: string;
}

export interface GeneratedProblems {
  similarProblems: Problem[];
  fillInBlanks: FillInBlankProblem[];
}

export interface Problem {
  id: number;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface FillInBlankProblem {
  id: number;
  sentence: string;
  blanks: string[];
  answer: string[];
}

export type AppStep = 'subject' | 'upload' | 'analyzing' | 'generating' | 'result';
