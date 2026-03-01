export type QuestionType = 'MULTIPLE_CHOICE' | 'INPUT' | 'MULTI_SELECT' | 'MATCHING';

export interface Question {
  id: number;
  question_text: string;
  type?: QuestionType;
  image_url?: string;
  options?: string[];
  correct_answer?: string; // For INPUT type, this could be a comma-separated list or JSON
  explanation_correct: string;
  explanation_wrong: string;
  hint: string;
  matching_pairs?: { id: string; left: string; right: string; drop_value: string }[];
}

export type GameState = 'SELECT_SECTION' | 'START' | 'VIDEO' | 'QUESTION' | 'FEEDBACK' | 'END';

export interface QuizSection {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  video_url?: string;
  questions: Question[];
}

export interface UserProgress {
  score: number;
  currentQuestionIndex: number;
  streak: number;
  answers: {
    questionId: number;
    selectedAnswer: string;
    isCorrect: boolean;
  }[];
}
