import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Mic, Square, Settings, Globe, MessageCircle, Sparkles } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface ConversationalCheckInProps {
  onBack: () => void;
}

const conversationQuestions = [
  "What did you have for breakfast this morning?",
  "Can you tell me about your favorite childhood memory?",
  "What was the name of the last beach or park you visited?",
  "Describe your typical morning routine.",
  "What's your favorite season and why?"
];

const languageOptions = [
  { id: 'openai-whisper', name: 'OpenAI Whisper', description: 'Multilingual speech recognition with 90+ global languages', flag: '🌍' },
  { id: 'ai4bharat', name: 'AI4Bharat', description: 'Specialized for Indian accent', flag: '🇮🇳' },
  { id: 'google-speech', name: 'Google Speech', description: 'High-quality speech recognition', flag: '🔊' }
];

export default function ConversationalCheckIn({ onBack }: ConversationalCheckInProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedLanguageEngine, setSelectedLanguageEngine] = useState(languageOptions[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [hasRecording, setHasRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [responses, setResponses] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);
  const timerRef = useRef<NodeJS.Timeout>();
  const { addAssessment } = useAppContext();

  const maxRecordingTime = 60; // 60 seconds max per question
  const currentQuestion = conversationQuestions[currentQuestionIndex];

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    setHasRecording(false);
    
    timerRef.current = setInterval(() => {
      setRecordingTime(prev => {
        if (prev >= maxRecordingTime - 1) {
          stopRecording();
          return maxRecordingTime;
        }
        return prev + 1;
      });
    }, 1000);
  };

  const stopRecording = () => {
    setIsRecording(false);
    setHasRecording(true);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const analyzeResponse = async () => {
    setIsAnalyzing(true);
    
    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate mock analysis for the response
    const analysis = generateMockAnalysis(currentQuestion, recordingTime);
    
    const newResponse = {
      question: currentQuestion,
      questionIndex: currentQuestionIndex,
      duration: recordingTime,
      analysis,
      timestamp: new Date().toISOString()
    };
    
    setResponses(prev => [...prev, newResponse]);
    setIsAnalyzing(false);
    setHasRecording(false);
    setRecordingTime(0);
    
    // Move to next question or show results
    if (currentQuestionIndex < conversationQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // All questions completed, show results
      generateFinalAssessment([...responses, newResponse]);
    }
  };

  const generateMockAnalysis = (question: string, duration: number) => {
    const baseScore = Math.random() * 20 + 70; // 70-90 base range
    
    // Adjust based on duration (optimal is 15-45 seconds)
    const durationFactor = duration < 10 ? 0.7 : duration > 60 ? 0.8 : 1.0;
    
    const memoryScore = Math.round(baseScore * durationFactor);
    const coherenceScore = Math.round((baseScore + Math.random() * 10 - 5) * durationFactor);
    const detailScore = Math.round((baseScore + Math.random() * 15 - 7) * durationFactor);
    
    return {
      memoryRecall: Math.min(100, Math.max(40, memoryScore)),
      coherence: Math.min(100, Math.max(45, coherenceScore)),
      detailLevel: Math.min(100, Math.max(50, detailScore)),
      responseTime: duration,
      overallScore: Math.round((memoryScore + coherenceScore + detailScore) / 3)
    };
  };

  const generateFinalAssessment = (allResponses: any[]) => {
    const avgScore = Math.round(
      allResponses.reduce((sum, r) => sum + r.analysis.overallScore, 0) / allResponses.length
    );
    
    const avgMemory = Math.round(
      allResponses.reduce((sum, r) => sum + r.analysis.memoryRecall, 0) / allResponses.length
    );
    
    const totalDuration = allResponses.reduce((sum, r) => sum + r.duration, 0);
    
    const assessment = {
      id: Date.now().toString(),
      type: 'conversation' as const,
      date: new Date().toISOString(),
      duration: totalDuration,
      score: avgScore,
      maxScore: 100,
      tasks: [{
        taskId: 'conversational-checkin',
        taskName: 'Conversational Memory Check-in',
        category: 'memory' as const,
        score: avgScore,
        maxScore: 100,
        timeToComplete: totalDuration,
        accuracy: avgScore / 100
      }],
      riskLevel: avgScore > 80 ? 'low' : avgScore > 60 ? 'moderate' : 'high' as const,
      riskScore: Math.max(0, 100 - avgScore),
      categoryScores: {
        memory: avgMemory,
        attention: 78,
        language: 82,
        executive: 75,
        speech: 80
      },
      recommendations: generateRecommendations(avgScore, allResponses)
    };
    
    addAssessment(assessment);
    setShowResults(true);
  };

  const generateRecommendations = (avgScore: number, responses: any[]) => {
    const recommendations = [];
    
    if (avgScore > 85) {
      recommendations.push("Excellent memory recall and conversational skills!");
      recommendations.push("Continue engaging in regular social conversations.");
    } else if (avgScore > 70) {
      recommendations.push("Good conversational memory with some areas for improvement.");
      recommendations.push("Practice recalling daily events and sharing stories.");
    } else {
      recommendations.push("Consider memory enhancement exercises and regular social interaction.");
      recommendations.push("Discuss results with healthcare provider for further evaluation.");
    }
    
    const shortResponses = responses.filter(r => r.duration < 15).length;
    if (shortResponses > responses.length / 2) {
      recommendations.push("Try to provide more detailed responses to questions.");
    }
    
    return recommendations;
  };

  const formatTime = (seconds: number) => {
    return `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, '0')}`;
  };

  if (showResults) {
    const avgScore = Math.round(
      responses.reduce((sum, r) => sum + r.analysis.overallScore, 0) / responses.length
    );
    
    return (
      <div className="space-y-8">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Conversational Assessment Results</h2>
            <p className="text-gray-600">Your memory and conversational analysis</p>
          </div>
        </div>

        {/* Overall Score */}
        <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-xl text-white p-8">
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">{avgScore}%</div>
            <div className="text-xl">Overall Conversational Score</div>
            <div className="text-green-100 mt-2">Based on {responses.length} questions</div>
          </div>
        </div>

        {/* Detailed Analysis */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-200 p-6 rounded-xl text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {Math.round(responses.reduce((sum, r) => sum + r.analysis.memoryRecall, 0) / responses.length)}%
            </div>
            <div className="text-gray-600">Memory Recall</div>
          </div>
          <div className="bg-white border border-gray-200 p-6 rounded-xl text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {Math.round(responses.reduce((sum, r) => sum + r.analysis.coherence, 0) / responses.length)}%
            </div>
            <div className="text-gray-600">Coherence</div>
          </div>
          <div className="bg-white border border-gray-200 p-6 rounded-xl text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {Math.round(responses.reduce((sum, r) => sum + r.analysis.detailLevel, 0) / responses.length)}%
            </div>
            <div className="text-gray-600">Detail Level</div>
          </div>
        </div>

        {/* Response Summary */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Response Summary</h3>
          <div className="space-y-4">
            {responses.map((response, index) => (
              <div key={index} className="border border-gray-100 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-gray-900">Question {index + 1}</h4>
                  <span className="text-sm text-gray-500">{formatTime(response.duration)}</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{response.question}</p>
                <div className="flex space-x-4 text-sm">
                  <span className="text-blue-600">Memory: {response.analysis.memoryRecall}%</span>
                  <span className="text-green-600">Coherence: {response.analysis.coherence}%</span>
                  <span className="text-purple-600">Detail: {response.analysis.detailLevel}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <Sparkles className="h-5 w-5 text-blue-600" />
            <span>AI Insights</span>
          </h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
              <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
              <p className="text-gray-700">Your memory recall shows consistent performance across different question types.</p>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
              <p className="text-gray-700">Conversational coherence indicates good cognitive organization skills.</p>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
              <p className="text-gray-700">Continue regular social interactions to maintain cognitive health.</p>
            </div>
          </div>
        </div>

        <div className="flex space-x-4">
          <button
            onClick={() => {
              setCurrentQuestionIndex(0);
              setResponses([]);
              setShowResults(false);
            }}
            className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Take Another Assessment
          </button>
          <button
            onClick={onBack}
            className="px-6 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Conversational Check-in</h2>
          <p className="text-gray-600">Memory assessment through natural conversation</p>
        </div>
      </div>

      {/* Speech Recognition Engine Selection */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <Globe className="h-5 w-5" />
          <span>Choose Speech Recognition Engine</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {languageOptions.slice(0, 2).map((option) => (
            <div
              key={option.id}
              onClick={() => setSelectedLanguageEngine(option)}
              className={`cursor-pointer border-2 rounded-lg p-4 transition-all ${
                selectedLanguageEngine.id === option.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-2xl">{option.flag}</span>
                <h4 className="font-semibold text-gray-900">{option.name}</h4>
              </div>
              <p className="text-sm text-gray-600">{option.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Question {currentQuestionIndex + 1} of {conversationQuestions.length}
          </h3>
          <div className="text-sm text-gray-600">
            Using: {selectedLanguageEngine.name}
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div
            className="bg-green-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / conversationQuestions.length) * 100}%` }}
          />
        </div>
        <div className="text-center">
          <div className="text-xl font-medium text-gray-900 mb-4">
            "{currentQuestion}"
          </div>
        </div>
      </div>

      {/* Recording Interface */}
      <div className="bg-white border border-gray-200 rounded-xl p-8">
        <div className="text-center space-y-6">
          {!isRecording && !hasRecording && !isAnalyzing && (
            <>
              <h3 className="text-xl font-semibold text-gray-900">Ready to Answer</h3>
              <p className="text-gray-600">Click the microphone to start recording your answer</p>
              <button
                onClick={startRecording}
                className="bg-green-500 hover:bg-green-600 text-white p-6 rounded-full transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                <Mic className="h-8 w-8" />
              </button>
              <p className="text-sm text-gray-500">Maximum recording time: 60 seconds</p>
            </>
          )}

          {isRecording && (
            <>
              <h3 className="text-xl font-semibold text-green-600">Recording...</h3>
              <div className="text-4xl font-mono font-bold text-green-600">
                {formatTime(recordingTime)} / {formatTime(maxRecordingTime)}
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${(recordingTime / maxRecordingTime) * 100}%` }}
                />
              </div>
              <button
                onClick={stopRecording}
                className="bg-gray-600 hover:bg-gray-700 text-white p-6 rounded-full transition-all duration-200 transform hover:scale-105 shadow-lg animate-pulse"
              >
                <Square className="h-8 w-8" />
              </button>
              <p className="text-sm text-gray-600">Click to stop recording</p>
            </>
          )}

          {hasRecording && !isAnalyzing && (
            <>
              <h3 className="text-xl font-semibold text-green-600">Answer Recorded!</h3>
              <div className="text-2xl font-semibold text-gray-900">
                Duration: {formatTime(recordingTime)}
              </div>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={analyzeResponse}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Analyze Answer</span>
                </button>
                <button
                  onClick={() => {
                    setHasRecording(false);
                    setRecordingTime(0);
                  }}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
                >
                  Record Again
                </button>
              </div>
            </>
          )}

          {isAnalyzing && (
            <>
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-green-200 border-t-green-600 mx-auto"></div>
              <h3 className="text-xl font-semibold text-green-600">Analyzing Response...</h3>
              <p className="text-gray-600">Processing with {selectedLanguageEngine.name}</p>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-md mx-auto">
                <p className="text-green-800 text-sm">
                  Analyzing memory recall, coherence, and response quality...
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Completed Questions */}
      {responses.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Completed Questions</h3>
          <div className="space-y-2">
            {responses.map((response, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-gray-700">Question {index + 1}</span>
                <div className="flex items-center space-x-4 text-sm">
                  <span className="text-green-600">✓ Completed</span>
                  <span className="text-gray-500">{formatTime(response.duration)}</span>
                  <span className="font-medium text-green-700">{response.analysis.overallScore}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}