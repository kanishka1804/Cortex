import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { AppState, AppContextType, CategoryScores, Assessment, User } from '../types';
import { generateBaselineScores } from '../utils/mockAI';
import { 
  saveToLocalStorage, 
  loadFromLocalStorage, 
  generateRealisticBaseline,
  calculateDementiaRisk,
  StoredUserData 
} from '../utils/localStorage';

const initialCategoryScores: CategoryScores = {
  memory: 78,
  attention: 82,
  language: 85,
  executive: 75,
  speech: 80
};

// Generate some dummy assessment history
const generateDummyAssessments = (): Assessment[] => {
  // Check if we have stored data first
  const storedData = loadFromLocalStorage();
  if (storedData && storedData.assessmentHistory.length > 0) {
    return storedData.assessmentHistory;
  }
  
  const assessments: Assessment[] = [];
  const now = new Date();
  
  for (let i = 0; i < 12; i++) {
    const date = new Date(now.getTime() - (i * 1.5 * 24 * 60 * 60 * 1000)); // Every 1.5 days
    const types = ['cognitive', 'speech', 'conversation'] as const;
    const type = types[i % 3];
    
    // Generate more realistic scores with slight decline over time
    const baseScore = 85 - (i * 1.2) + (Math.random() * 10 - 5);
    const score = Math.max(60, Math.min(100, Math.round(baseScore)));
    
    const categoryScores = generateRealisticBaseline(72);
    // Apply some variation based on assessment type
    if (type === 'speech') {
      categoryScores.speech = Math.round(score * 0.9 + Math.random() * 10);
    } else if (type === 'cognitive') {
      categoryScores.memory = Math.round(score * 0.95 + Math.random() * 8);
      categoryScores.attention = Math.round(score * 0.92 + Math.random() * 12);
    }
    
    assessments.push({
      id: `dummy-${i}`,
      type,
      date: date.toISOString(),
      duration: Math.floor(Math.random() * 300) + 120, // 2-7 minutes
      score,
      maxScore: 100,
      tasks: [{
        taskId: `${type}-task`,
        taskName: `${type.charAt(0).toUpperCase() + type.slice(1)} Assessment`,
        category: type === 'cognitive' ? 'memory' : type === 'speech' ? 'speech' : 'memory',
        score,
        maxScore: 100,
        timeToComplete: Math.floor(Math.random() * 300) + 120,
        accuracy: score / 100
      }],
      riskLevel: score > 80 ? 'low' : score > 60 ? 'moderate' : 'high',
      riskScore: calculateDementiaRisk(categoryScores, []),
      categoryScores,
      recommendations: [
        score > 80 ? 'Excellent performance - maintain current activities' : 
        score > 70 ? 'Good performance - continue regular practice' :
        'Consider additional cognitive exercises and professional consultation'
      ]
    });
  }
  
  return assessments.reverse(); // Most recent first
};

// Load initial data from localStorage or generate defaults
const loadInitialData = () => {
  const storedData = loadFromLocalStorage();
  
  if (storedData) {
    return {
      assessmentHistory: storedData.assessmentHistory,
      categoryScores: storedData.categoryScores,
      baselineScores: storedData.baselineScores,
      overallRiskScore: storedData.overallRiskScore
    };
  }
  
  const baseline = generateRealisticBaseline(72);
  const assessments = generateDummyAssessments();
  const latest = assessments[0];
  
  return {
    assessmentHistory: assessments,
    categoryScores: latest ? latest.categoryScores : initialCategoryScores,
    baselineScores: baseline,
    overallRiskScore: latest ? latest.riskScore : 25
  };
};

const initialData = loadInitialData();

const initialState: AppState = {
  user: {
    id: 'user-1',
    name: 'Robert Johnson',
    age: 72,
    email: 'robert.johnson@email.com',
    language: 'en',
    baselineScores: initialData.baselineScores,
    assessmentHistory: []
  },
  currentAssessment: null,
  assessmentHistory: initialData.assessmentHistory,
  categoryScores: initialData.categoryScores,
  baselineScores: initialData.baselineScores,
  overallRiskScore: initialData.overallRiskScore,
  isLoading: false
};

type AppAction =
  | { type: 'SET_USER'; payload: User }
  | { type: 'UPDATE_CATEGORY_SCORES'; payload: Partial<CategoryScores> }
  | { type: 'ADD_ASSESSMENT'; payload: Assessment }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'CALCULATE_RISK_SCORE' }
  | { type: 'SET_BASELINE_SCORES'; payload: CategoryScores };

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        baselineScores: action.payload.baselineScores || state.baselineScores
      };
    
    case 'UPDATE_CATEGORY_SCORES':
      const updatedScores = { ...state.categoryScores, ...action.payload };
      return {
        ...state,
        categoryScores: updatedScores,
        overallRiskScore: calculateOverallRiskScore(updatedScores)
      };
    
    case 'ADD_ASSESSMENT':
      const newHistory = [action.payload, ...state.assessmentHistory];
      return {
        ...state,
        assessmentHistory: newHistory,
        currentAssessment: action.payload,
        categoryScores: action.payload.categoryScores,
        overallRiskScore: action.payload.riskScore
      };
    
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      };
    
    case 'CALCULATE_RISK_SCORE':
      return {
        ...state,
        overallRiskScore: calculateOverallRiskScore(state.categoryScores)
      };
    
    case 'SET_BASELINE_SCORES':
      return {
        ...state,
        baselineScores: action.payload
      };
    
    default:
      return state;
  }
};

// Weighted calculation for overall risk score
const calculateOverallRiskScore = (scores: CategoryScores): number => {
  // Ensure scores are valid numbers
  const safeScores = {
    memory: scores.memory || 78,
    executive: scores.executive || 75,
    language: scores.language || 85,
    attention: scores.attention || 82,
    speech: scores.speech || 80
  };
  
  const weights = {
    memory: 0.3,      // Memory is most important
    executive: 0.25,  // Executive function is critical
    language: 0.2,    // Language changes are significant
    attention: 0.15,  // Attention deficits matter
    speech: 0.1       // Speech patterns are supportive
  };
  
  const weightedSum = 
    safeScores.memory * weights.memory +
    safeScores.executive * weights.executive +
    safeScores.language * weights.language +
    safeScores.attention * weights.attention +
    safeScores.speech * weights.speech;
  
  // Convert to risk score (lower performance = higher risk)
  const riskScore = Math.max(0, Math.min(100, 100 - weightedSum));
  return Math.round(riskScore) || 25;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  const updateCategoryScores = (scores: Partial<CategoryScores>) => {
    dispatch({ type: 'UPDATE_CATEGORY_SCORES', payload: scores });
  };
  
  const addAssessment = (assessment: Assessment) => {
    // Calculate updated risk score
    const updatedRiskScore = calculateDementiaRisk(
      assessment.categoryScores,
      [assessment, ...state.assessmentHistory]
    );
    
    const updatedAssessment = {
      ...assessment,
      riskScore: updatedRiskScore
    };
    
    dispatch({ type: 'ADD_ASSESSMENT', payload: assessment });
    
    // Save to localStorage
    const dataToSave: StoredUserData = {
      assessmentHistory: [updatedAssessment, ...state.assessmentHistory],
      categoryScores: assessment.categoryScores,
      baselineScores: state.baselineScores,
      overallRiskScore: updatedRiskScore,
      lastUpdated: new Date().toISOString()
    };
    
    saveToLocalStorage(dataToSave);
  };
  
  const calculateRiskScore = (): number => {
    return calculateDementiaRisk(state.categoryScores, state.assessmentHistory);
  };
  
  const setUser = (user: User) => {
    dispatch({ type: 'SET_USER', payload: user });
  };
  
  const setLoading = (loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };
  
  const contextValue: AppContextType = {
    state,
    updateCategoryScores,
    addAssessment,
    calculateRiskScore,
    setUser,
    setLoading
  };
  
  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};