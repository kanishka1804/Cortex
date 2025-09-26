// Mock AI functions for development and testing
export const generateBaselineScores = () => {
  return {
    memory: Math.floor(Math.random() * 30) + 70, // 70-100
    attention: Math.floor(Math.random() * 30) + 70,
    processing: Math.floor(Math.random() * 30) + 70,
    executive: Math.floor(Math.random() * 30) + 70,
    language: Math.floor(Math.random() * 30) + 70,
    overall: Math.floor(Math.random() * 30) + 70
  };
};

export const mockCognitiveAnalysis = (gameData: any) => {
  return {
    reactionTime: Math.floor(Math.random() * 500) + 300 || 450, // 300-800ms
    accuracy: Math.floor(Math.random() * 20) + 80 || 85, // 80-100%
    consistency: Math.floor(Math.random() * 30) + 70 || 78,
    improvement: Math.floor(Math.random() * 10) - 5 || 2, // -5 to +5
    riskFactors: Math.random() > 0.7 ? ['slower-reaction-time'] : [],
    recommendations: [
      'Continue regular cognitive exercises',
      'Maintain consistent sleep schedule',
      'Stay physically active'
    ]
  };
};

export const mockSpeechAnalysis = (audioData: any) => {
  return {
    fluency: Math.floor(Math.random() * 20) + 80 || 85,
    clarity: Math.floor(Math.random() * 20) + 80 || 82,
    pace: Math.floor(Math.random() * 20) + 80 || 78,
    vocabulary: Math.floor(Math.random() * 20) + 80 || 88,
    coherence: Math.floor(Math.random() * 20) + 80 || 84,
    riskIndicators: Math.random() > 0.8 ? ['word-finding-difficulty'] : [],
    transcript: 'This is a mock transcript of the speech analysis.',
    confidence: Math.floor(Math.random() * 20) + 80 || 86,
    overallScore: Math.floor(Math.random() * 20) + 80 || 84
  };
};

export const mockComprehensiveAnalysis = (allData: any) => {
  const riskScore = Math.floor(Math.random() * 40) + 10 || 25; // 10-50 (lower is better)
  
  return {
    overallRiskScore: riskScore,
    riskLevel: riskScore < 20 ? 'low' : riskScore < 35 ? 'moderate' : 'high',
    categoryScores: {
      memory: Math.floor(Math.random() * 30) + 70 || 78, // 70-100
      attention: Math.floor(Math.random() * 30) + 70 || 82,
      language: Math.floor(Math.random() * 30) + 70 || 85,
      executive: Math.floor(Math.random() * 30) + 70 || 75,
      speech: Math.floor(Math.random() * 30) + 70 || 80
    },
    keyFindings: [
      'Cognitive performance within normal range',
      'Speech patterns show good fluency',
      'Reaction times are consistent'
    ],
    recommendations: [
      'Continue current lifestyle habits',
      'Regular cognitive stimulation recommended',
      'Monitor changes over time'
    ],
    nextAssessment: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
    trends: {
      cognitive: Math.random() > 0.5 ? 'stable' : 'improving' || 'stable',
      speech: Math.random() > 0.5 ? 'stable' : 'improving' || 'stable',
      overall: Math.random() > 0.5 ? 'stable' : 'improving' || 'stable'
    }
  };
};