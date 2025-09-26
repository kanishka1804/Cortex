import React, { useState } from 'react';
import { ArrowLeft, Download, Share } from 'lucide-react';
import CognitiveTest from './CognitiveTest';
import SpeechAnalyzer from './SpeechAnalyzer';
import RiskScoreDisplay from './RiskScoreDisplay';
import { TaskResult, Assessment, SpeechAnalysis } from '../types';
import { mockComprehensiveAnalysis } from '../utils/mockAI';
import { cognitiveTasks } from '../data/tasks';
import { useAppContext } from '../context/AppContext';

interface AssessmentFlowProps {
  taskId: string;
  onComplete: (assessment: Assessment) => void;
  onBack: () => void;
}

export default function AssessmentFlow({ taskId, onComplete, onBack }: AssessmentFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [taskResults, setTaskResults] = useState<TaskResult[]>([]);
  const [speechAnalysis, setSpeechAnalysis] = useState<SpeechAnalysis | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const { updateCategoryScores, addAssessment } = useAppContext();
  
  const isComprehensive = taskId === 'comprehensive';
  const steps = isComprehensive 
    ? ['cognitive', 'speech', 'results']
    : ['cognitive', 'results'];
  
  const currentTask = cognitiveTasks.find(t => t.id === taskId);
  
  const handleCognitiveTestComplete = (score: number, maxScore: number, timeSpent: number, category: string) => {
    const result: TaskResult = {
      taskId,
      taskName: currentTask?.name || 'Assessment',
      category: category as 'memory' | 'attention' | 'language' | 'executive' | 'speech',
      score,
      maxScore,
      timeToComplete: timeSpent,
      accuracy: score / 100 // Score is already a percentage
    };
    
    setTaskResults([result]);
    setCurrentStep(prev => prev + 1);
    
    // Update category scores immediately
    const categoryScore = score; // Score is already a percentage
    updateCategoryScores({
      [category]: Math.round(categoryScore)
    });
  };
  
  const handleSpeechAnalysisComplete = (analysis: SpeechAnalysis) => {
    setSpeechAnalysis(analysis);
    setCurrentStep(prev => prev + 1);
  };
  
  const finalizeAssessment = () => {
    // Add speech analysis as a task result if available
    let allTaskResults = [...taskResults];
    if (speechAnalysis) {
      allTaskResults.push({
        taskId: 'speech-analysis',
        taskName: 'Speech Pattern Analysis',
        category: 'speech',
        score: speechAnalysis.overallScore,
        maxScore: 100,
        timeToComplete: 60, // Approximate
        accuracy: speechAnalysis.overallScore / 100
      });
      
      // Update speech category score
      updateCategoryScores({
        speech: speechAnalysis.overallScore
      });
    }
    
    // Use mock comprehensive analysis
    const analysis = mockComprehensiveAnalysis(allTaskResults);
    const riskLevel = analysis.riskScore < 30 ? 'low' : analysis.riskScore < 60 ? 'moderate' : 'high';
    
    // Ensure all scores are valid numbers
    const totalScore = allTaskResults.reduce((sum, task) => sum + (task.score || 0), 0);
    const totalMaxScore = allTaskResults.reduce((sum, task) => sum + (task.maxScore || 100), 0);
    const finalScore = totalMaxScore > 0 ? Math.round((totalScore / totalMaxScore) * 100) : 85;
    
    const assessment: Assessment = {
      id: Date.now().toString(),
      type: isComprehensive ? 'comprehensive' : 'cognitive',
      date: new Date().toISOString(),
      duration: allTaskResults.reduce((sum, task) => sum + (task.timeToComplete || 0), 0),
      score: finalScore,
      maxScore: 100,
      tasks: allTaskResults,
      riskLevel,
      riskScore: analysis.riskScore || 25,
      categoryScores: analysis.categoryScores,
      recommendations: analysis.recommendations
    };
    
    setIsCompleted(true);
    addAssessment(assessment);
    onComplete(assessment);
  };
  
  if (steps[currentStep] === 'results' || isCompleted) {
    // Get the latest assessment or calculate from current results
    const analysis = mockComprehensiveAnalysis(taskResults);
    
    return (
      <div className="space-y-8">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h2 className="text-2xl font-bold text-gray-900">Assessment Results</h2>
        </div>
        
        <RiskScoreDisplay />
        
        {speechAnalysis && (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Speech Analysis</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{speechAnalysis.overallScore}%</div>
                <div className="text-sm text-gray-600">Overall</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">{speechAnalysis.fluency.toFixed(1)}%</div>
                <div className="text-sm text-gray-600">Fluency</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">{speechAnalysis.coherence.toFixed(1)}%</div>
                <div className="text-sm text-gray-600">Coherence</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">{speechAnalysis.vocabulary.toFixed(1)}%</div>
                <div className="text-sm text-gray-600">Vocabulary</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">{speechAnalysis.semanticContent.toFixed(1)}%</div>
                <div className="text-sm text-gray-600">Content</div>
              </div>
            </div>
          </div>
        )}
        
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommendations</h3>
          <ul className="space-y-2">
            {analysis.recommendations.map((rec, index) => (
              <li key={index} className="flex items-start space-x-2">
                <span className="text-blue-600 font-bold">•</span>
                <span className="text-gray-700">{rec}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Detailed Scores</h3>
          <div className="space-y-3">
            {taskResults.map((result, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-900">{result.taskName}</span>
                <div className="text-right">
                  <div className="font-semibold text-blue-600">
                    {Math.round(result.accuracy * 100)}%
                  </div>
                  <div className="text-xs text-gray-500">
                    {Math.floor(result.timeToComplete / 60)}m {result.timeToComplete % 60}s
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex space-x-4">
          <button
            onClick={finalizeAssessment}
            className="flex-1 bg-gradient-to-r from-blue-600 to-teal-600 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-700 hover:to-teal-700 transition-all duration-200"
          >
            Save Results
          </button>
          <button className="flex items-center space-x-2 px-6 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="h-4 w-4" />
            <span>Download Report</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Share className="h-4 w-4" />
            <span>Share</span>
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {currentTask?.name || 'Cognitive Assessment'}
          </h2>
          <p className="text-gray-600">
            Step {currentStep + 1} of {steps.length}
          </p>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-blue-600 to-teal-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
        />
      </div>
      
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        {steps[currentStep] === 'cognitive' && (
          <CognitiveTest
            testType={currentTask?.type || 'memory'}
            taskId={taskId}
            onComplete={handleCognitiveTestComplete}
          />
        )}
        
        {steps[currentStep] === 'speech' && (
          <SpeechAnalyzer onAnalysisComplete={handleSpeechAnalysisComplete} />
        )}
      </div>
    </div>
  );
}