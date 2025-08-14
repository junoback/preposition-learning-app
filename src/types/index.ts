// Core data types for the preposition learning app

export type PrepositionType = 'in' | 'on' | 'at' | 'with' | 'for' | 'by';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export type ScenarioType = 'interview' | 'meeting' | 'email' | 'presentation' | 'networking' | 'general';

export type ExerciseType = 'multiple-choice' | 'fill-in-blank' | 'sentence-correction';

export interface PrepositionExample {
  id: string;
  sentence: string;
  answer: PrepositionType;
  explanation: string;
  difficulty: DifficultyLevel;
  scenario: ScenarioType;
  alternatives: Record<PrepositionType, string>;
  category: string;
}

export interface PrepositionData {
  preposition: PrepositionType;
  title: string;
  description: string;
  rules: string[];
  examples: PrepositionExample[];
  commonMistakes: string[];
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  preposition: PrepositionType;
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: DifficultyLevel;
  scenario: ScenarioType;
}

export interface UserProgress {
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  streakCount: number;
  lastStudyDate: string;
  prepositionStats: Record<PrepositionType, {
    total: number;
    correct: number;
    lastPracticed: string;
  }>;
}

export interface UserAnswer {
  questionId: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  timestamp: string;
  timeTaken: number;
  preposition: PrepositionType;
}

export interface StudySession {
  id: string;
  date: string;
  duration: number;
  questionsAnswered: number;
  correctAnswers: number;
  prepositionsFocused: PrepositionType[];
}

export interface AppSettings {
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  animationsEnabled: boolean;
  difficulty: DifficultyLevel;
  dailyGoal: number;
}

export interface LearningStats {
  overallAccuracy: number;
  weakestPreposition: PrepositionType;
  strongestPreposition: PrepositionType;
  totalStudyTime: number;
  streakDays: number;
  recentSessions: StudySession[];
}