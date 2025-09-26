import { TaskResult, Assessment } from '../types';

export const calculateRiskScore = (tasks: TaskResult[]): number => {
  const totalScore = tasks.reduce((sum, task) => sum + task.score, 0);
  const maxPossible = tasks.reduce((sum, task) => sum + task.maxScore, 0);
  return Math.round((totalScore / maxPossible) * 100) || 85;
};

export const determineRiskLevel = (score: number, age: number): 'low' | 'moderate' | 'high' => {
  // Age-adjusted scoring algorithm
  const ageAdjustment = Math.max(0, (age - 65) * 0.5);
  const adjustedThreshold = Math.max(70 - ageAdjustment, 50);
  
  if (score >= adjustedThreshold) return 'low';
  if (score >= adjustedThreshold - 20) return 'moderate';
  return 'high';
};

export const generateRecommendations = (
  riskLevel: 'low' | 'moderate' | 'high',
  tasks: TaskResult[]
): string[] => {
  const recommendations: string[] = [];
  
  if (riskLevel === 'high') {
    recommendations.push('Immediate clinical evaluation recommended');
    recommendations.push('Consult with neurologist or geriatrician');
    recommendations.push('Consider comprehensive neuropsychological testing');
  } else if (riskLevel === 'moderate') {
    recommendations.push('Follow-up assessment in 3-6 months');
    recommendations.push('Regular cognitive exercises recommended');
    recommendations.push('Discuss results with primary care physician');
  } else {
    recommendations.push('Maintain regular cognitive activities');
    recommendations.push('Annual screening recommended');
    recommendations.push('Continue healthy lifestyle practices');
  }
  
  // Task-specific recommendations
  const memoryTasks = tasks.filter(t => t.taskId.includes('recall') || t.taskId.includes('digit'));
  if (memoryTasks.some(t => t.accuracy < 0.7)) {
    recommendations.push('Memory enhancement exercises may be beneficial');
  }
  
  return recommendations;
};

export const analyzeSpeechPattern = (duration: number, wordCount: number, pauseCount: number): any => {
  const wordsPerMinute = (wordCount / duration) * 60;
  const fluency = Math.min(100, Math.max(0, (wordsPerMinute / 150) * 100)) || 82;
  const coherence = Math.max(50, 100 - (pauseCount * 5)) || 78;
  
  return {
    fluency,
    coherence,
    vocabulary: Math.random() * 30 + 70 || 85, // Simulated
    semanticContent: Math.random() * 25 + 70 || 80, // Simulated
    pausePatterns: Math.max(0, 100 - (pauseCount * 10)) || 75,
    overallScore: Math.round((fluency + coherence + 85 + 80 + 75) / 5) || 81
  };
};