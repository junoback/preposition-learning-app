import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { UserProgress, UserAnswer, AppSettings, PrepositionType, StudySession } from '../types';

interface AppState {
  userProgress: UserProgress;
  settings: AppSettings;
  currentSession: StudySession | null;
  recentAnswers: UserAnswer[];
  isLoading: boolean;
  error: string | null;
}

type AppAction = 
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'UPDATE_PROGRESS'; payload: Partial<UserProgress> }
  | { type: 'ADD_ANSWER'; payload: UserAnswer }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<AppSettings> }
  | { type: 'START_SESSION' }
  | { type: 'END_SESSION' }
  | { type: 'LOAD_SAVED_DATA'; payload: Partial<AppState> };

const initialState: AppState = {
  userProgress: {
    totalQuestions: 0,
    correctAnswers: 0,
    incorrectAnswers: 0,
    streakCount: 0,
    lastStudyDate: '',
    prepositionStats: {
      in: { total: 0, correct: 0, lastPracticed: '' },
      on: { total: 0, correct: 0, lastPracticed: '' },
      at: { total: 0, correct: 0, lastPracticed: '' },
      with: { total: 0, correct: 0, lastPracticed: '' },
      for: { total: 0, correct: 0, lastPracticed: '' },
      by: { total: 0, correct: 0, lastPracticed: '' },
    },
  },
  settings: {
    theme: 'light',
    soundEnabled: true,
    animationsEnabled: true,
    difficulty: 'beginner',
    dailyGoal: 20,
  },
  currentSession: null,
  recentAnswers: [],
  isLoading: false,
  error: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'UPDATE_PROGRESS':
      return { 
        ...state, 
        userProgress: { ...state.userProgress, ...action.payload }
      };
    
    case 'ADD_ANSWER':
      const answer = action.payload;
      const updatedProgress = { ...state.userProgress };
      
      // Update overall stats
      updatedProgress.totalQuestions++;
      if (answer.isCorrect) {
        updatedProgress.correctAnswers++;
        updatedProgress.streakCount++;
      } else {
        updatedProgress.incorrectAnswers++;
        updatedProgress.streakCount = 0;
      }
      
      // Update preposition-specific stats
      const prepStats = updatedProgress.prepositionStats[answer.preposition];
      prepStats.total++;
      if (answer.isCorrect) {
        prepStats.correct++;
      }
      prepStats.lastPracticed = answer.timestamp;
      updatedProgress.lastStudyDate = answer.timestamp;
      
      return {
        ...state,
        userProgress: updatedProgress,
        recentAnswers: [answer, ...state.recentAnswers.slice(0, 9)], // Keep last 10 answers
      };
    
    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload }
      };
    
    case 'START_SESSION':
      return {
        ...state,
        currentSession: {
          id: Date.now().toString(),
          date: new Date().toISOString(),
          duration: 0,
          questionsAnswered: 0,
          correctAnswers: 0,
          prepositionsFocused: [],
        }
      };
    
    case 'END_SESSION':
      return { ...state, currentSession: null };
    
    case 'LOAD_SAVED_DATA':
      return { ...state, ...action.payload };
    
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}>({
  state: initialState,
  dispatch: () => null,
});

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load saved data from localStorage on mount
  useEffect(() => {
    const loadSavedData = () => {
      try {
        const savedProgress = localStorage.getItem('preposition-app-progress');
        const savedSettings = localStorage.getItem('preposition-app-settings');
        const savedAnswers = localStorage.getItem('preposition-app-recent-answers');

        if (savedProgress) {
          const progress = JSON.parse(savedProgress);
          dispatch({ type: 'UPDATE_PROGRESS', payload: progress });
        }

        if (savedSettings) {
          const settings = JSON.parse(savedSettings);
          dispatch({ type: 'UPDATE_SETTINGS', payload: settings });
        }

        if (savedAnswers) {
          const answers = JSON.parse(savedAnswers);
          dispatch({ type: 'LOAD_SAVED_DATA', payload: { recentAnswers: answers } });
        }
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    };

    loadSavedData();
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem('preposition-app-progress', JSON.stringify(state.userProgress));
      localStorage.setItem('preposition-app-settings', JSON.stringify(state.settings));
      localStorage.setItem('preposition-app-recent-answers', JSON.stringify(state.recentAnswers));
    } catch (error) {
      console.error('Error saving data to localStorage:', error);
    }
  }, [state.userProgress, state.settings, state.recentAnswers]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};