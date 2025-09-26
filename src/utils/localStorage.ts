// Local Storage utilities for Cortex AI
export interface StoredAssessment {
  id: string;
  type: 'memory' | 'cognitive' | 'speech' | 'comprehensive' | 'conversation';
  date: string;
  duration: number;
  score: number;
  maxScore: number;
  tasks: any[];
  riskLevel: 'low' | 'moderate' | 'high';
  riskScore: number;
  categoryScores: {
    memory: number;
    attention: number;
    language: number;
    executive: number;
    speech: number;
  };
  recommendations: string[];
}

export interface StoredUserData {
  assessmentHistory: StoredAssessment[];
  categoryScores: {
    memory: number;
    attention: number;
    language: number;
    executive: number;
    speech: number;
  };
  baselineScores: {
    memory: number;
    attention: number;
    language: number;
    executive: number;
    speech: number;
  };
  overallRiskScore: number;
  lastUpdated: string;
}

const STORAGE_KEY = 'cortex-ai-data';

export const saveToLocalStorage = (data: StoredUserData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
};

export const loadFromLocalStorage = (): StoredUserData | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return null;
  }
};

export const clearLocalStorage = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear localStorage:', error);
  }
};

// Generate realistic baseline scores based on age
export const generateRealisticBaseline = (age: number = 72) => {
  const ageAdjustment = Math.max(0, (age - 65) * 0.8);
  const baseScore = Math.max(70, 88 - ageAdjustment);
  
  return {
    memory: Math.round(baseScore + (Math.random() - 0.5) * 8),
    attention: Math.round(baseScore + (Math.random() - 0.5) * 6),
    language: Math.round(baseScore + (Math.random() - 0.5) * 10),
    executive: Math.round(baseScore + (Math.random() - 0.5) * 12),
    speech: Math.round(baseScore + (Math.random() - 0.5) * 6)
  };
};

// Calculate dementia risk score based on assessment results
export const calculateDementiaRisk = (
  categoryScores: any,
  assessmentHistory: StoredAssessment[]
): number => {
  // Handle undefined categoryScores
  if (!categoryScores || typeof categoryScores !== 'object') {
    return 25; // Default risk score
  }
  
  // Weighted calculation for dementia risk
  const weights = {
    memory: 0.35,      // Memory is most critical for dementia
    executive: 0.25,   // Executive function is highly important
    language: 0.20,    // Language changes are significant
    attention: 0.15,   // Attention deficits matter
    speech: 0.05       // Speech patterns are supportive
  };
  
  const weightedSum = 
    (categoryScores.memory || 80) * weights.memory +
    (categoryScores.executive || 75) * weights.executive +
    (categoryScores.language || 85) * weights.language +
    (categoryScores.attention || 82) * weights.attention +
    (categoryScores.speech || 80) * weights.speech;
  
  // Convert to risk score (lower performance = higher risk)
  let riskScore = Math.max(0, Math.min(100, 100 - weightedSum));
  
  // Adjust based on assessment history trends
  if (assessmentHistory.length >= 3) {
    const recentScores = assessmentHistory.slice(0, 3).map(a => a.score);
    const trend = recentScores[0] - recentScores[2]; // Recent vs older
    
    if (trend < -10) {
      riskScore += 5; // Declining trend increases risk
    } else if (trend > 10) {
      riskScore -= 3; // Improving trend decreases risk
    }
  }
  
  return Math.round(Math.max(0, Math.min(100, riskScore)));
};

// Detect performance deviations from baseline
export const detectDeviations = (
  currentScores: any,
  baselineScores: any,
  threshold: number = 10
) => {
  const deviations = [];
  
  Object.keys(currentScores).forEach(category => {
    const current = currentScores[category];
    const baseline = baselineScores[category];
    const deviation = baseline - current;
    
    if (deviation > threshold) {
      deviations.push({
        category,
        deviation,
        severity: deviation > 20 ? 'high' : deviation > 15 ? 'moderate' : 'mild',
        current,
        baseline
      });
    }
  });
  
  return deviations;
};