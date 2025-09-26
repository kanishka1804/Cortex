export interface User {
  id: string;
  name: string;
  age: number;
  email: string;
  language: string;
  baselineScores?: CategoryScores;
  assessmentHistory: Assessment[];
}

export interface CategoryScores {
  memory: number;
  attention: number;
  language: number;
  executive: number;
  speech: number;
}

export interface Assessment {
  id: string;
  type: 'memory' | 'cognitive' | 'speech' | 'comprehensive';
  date: string;
  duration: number;
  score: number;
  maxScore: number;
  tasks: TaskResult[];
  riskLevel: 'low' | 'moderate' | 'high';
  riskScore: number;
  categoryScores: CategoryScores;
  recommendations: string[];
}

export interface TaskResult {
  taskId: string;
  taskName: string;
  category: 'memory' | 'attention' | 'language' | 'executive' | 'speech';
  score: number;
  maxScore: number;
  timeToComplete: number;
  accuracy: number;
  notes?: string;
}

export interface CognitiveTask {
  id: string;
  name: string;
  description: string;
  type: 'memory' | 'attention' | 'language' | 'executive';
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: number;
}

export interface SpeechAnalysis {
  fluency: number;
  coherence: number;
  vocabulary: number;
  semanticContent: number;
  pausePatterns: number;
  overallScore: number;
}

export interface AppState {
  user: User | null;
  currentAssessment: Assessment | null;
  assessmentHistory: Assessment[];
  categoryScores: CategoryScores;
  baselineScores: CategoryScores;
  overallRiskScore: number;
  isLoading: boolean;
}

export interface AppContextType {
  state: AppState;
  updateCategoryScores: (scores: Partial<CategoryScores>) => void;
  addAssessment: (assessment: Assessment) => void;
  calculateRiskScore: () => number;
  setUser: (user: User) => void;
  setLoading: (loading: boolean) => void;
}