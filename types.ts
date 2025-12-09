
export enum ViewState {
  ONBOARDING = 'ONBOARDING',
  LEARN = 'LEARN',
  QUIZ = 'QUIZ',
  VICTORY = 'VICTORY'
}

export interface QuizQuestion {
  id: number;
  question: string;
  context: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
