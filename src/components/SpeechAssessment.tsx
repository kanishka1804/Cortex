import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Mic, Square, Play, RotateCcw, Sparkles } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { mockSpeechAnalysis } from '../utils/mockAI';

interface SpeechAssessmentProps {
  onBack: () => void;
}

const storyPrompts = [
  {
    id: 'picnic',
    title: 'Friends Picnic',
    image: '/images/picnic-scene.jpg',
    description: 'Tell a story about these 5 friends having a picnic in the park'
  },
  {
    id: 'beach',
    title: 'Busy Beach Day',
    image: '/images/beach-scene.jpg',
    description: 'Describe what you see happening at this busy beach scene'
  },
  {
    id: 'market',
    title: 'Local Market',
    image: '/images/market-scene.jpg',
    description: 'Tell a story about shopping at this vibrant local market'
  },
  {
    id: 'park',
    title: 'Cookie',
    image: '/images/cookie-theft.jpg',
    description: 'Describe the activities you see in this kitchen'
  }
];

export default function SpeechAssessment({ onBack }: SpeechAssessmentProps) {
  const [selectedPrompt, setSelectedPrompt] = useState(storyPrompts[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [hasRecording, setHasRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [showResults, setShowResults] = useState(false);
  const timerRef = useRef<NodeJS.Timeout>();
  const { addAssessment } = useAppContext();

  const maxRecordingTime = 30; // 30 seconds max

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

  const resetRecording = () => {
    setIsRecording(false);
    setHasRecording(false);
    setRecordingTime(0);
    setAnalysisResult(null);
    setShowResults(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const analyzeRecording = async () => {
    setIsAnalyzing(true);
    
    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Generate mock analysis
    const analysis = mockSpeechAnalysis(recordingTime);
    
    // Generate personalized feedback
    const feedback = generatePersonalizedFeedback(analysis);
    
    setAnalysisResult({ ...analysis, feedback });
    setIsAnalyzing(false);
    setShowResults(true);
    
    // Save assessment
    const assessment = {
      id: Date.now().toString(),
      type: 'speech' as const,
      date: new Date().toISOString(),
      duration: recordingTime,
      score: analysis.overallScore,
      maxScore: 100,
      tasks: [{
        taskId: 'speech-story',
        taskName: 'Story Telling Assessment',
        category: 'speech' as const,
        score: analysis.overallScore,
        maxScore: 100,
        timeToComplete: recordingTime,
        accuracy: analysis.overallScore / 100
      }],
      riskLevel: analysis.overallScore > 80 ? 'low' : analysis.overallScore > 60 ? 'moderate' : 'high' as const,
      riskScore: Math.max(0, 100 - analysis.overallScore),
      categoryScores: {
        memory: 75,
        attention: 80,
        language: analysis.vocabulary,
        executive: 78,
        speech: analysis.overallScore
      },
      recommendations: [
        'Continue regular speech exercises',
        'Practice storytelling daily',
        'Read aloud for 10 minutes each day'
      ]
    };
    
    addAssessment(assessment);
  };

  const generatePersonalizedFeedback = (analysis: any) => {
    const feedbacks = [];
    
    if (analysis.fluency > 80) {
      feedbacks.push("Excellent verbal fluency! Your speech flows naturally and smoothly.");
    } else if (analysis.fluency > 60) {
      feedbacks.push("Good verbal fluency with room for improvement. Try reading aloud daily.");
    } else {
      feedbacks.push("We've noticed some hesitation in speech flow. Practice tongue twisters to improve fluency.");
    }
    
    if (analysis.vocabulary > 75) {
      feedbacks.push("Great vocabulary usage! You demonstrate strong word selection skills.");
    } else {
      feedbacks.push("Consider expanding your vocabulary through daily reading and word games.");
    }
    
    if (analysis.coherence > 70) {
      feedbacks.push("Your story structure is coherent and easy to follow.");
    } else {
      feedbacks.push("Focus on organizing your thoughts before speaking to improve coherence.");
    }
    
    // Weekly progress simulation
    const weeklyProgress = [
      "We've noticed slight improvement in verbal fluency this week - keep it up!",
      "Your storytelling skills have shown consistent progress over the past week.",
      "Great job maintaining regular speech practice this week!",
      "Your vocabulary usage has improved compared to last week's assessment."
    ];
    
    feedbacks.push(weeklyProgress[Math.floor(Math.random() * weeklyProgress.length)]);
    
    return feedbacks;
  };

  const formatTime = (seconds: number) => {
    return `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, '0')}`;
  };

  if (showResults && analysisResult) {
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
            <h2 className="text-3xl font-bold text-gray-900">Speech Analysis Results</h2>
            <p className="text-gray-600">Your storytelling assessment results</p>
          </div>
        </div>

        {/* Overall Score */}
        <div className="bg-gradient-to-r from-blue-500 to-teal-500 rounded-xl text-white p-8">
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">{analysisResult.overallScore}%</div>
            <div className="text-xl">Overall Speech Score</div>
            <div className="text-blue-100 mt-2">Based on {recordingTime} seconds of speech</div>
          </div>
        </div>

        {/* Detailed Scores */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white border border-gray-200 p-6 rounded-xl text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{analysisResult.fluency}%</div>
            <div className="text-gray-600">Fluency</div>
          </div>
          <div className="bg-white border border-gray-200 p-6 rounded-xl text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">{analysisResult.coherence}%</div>
            <div className="text-gray-600">Coherence</div>
          </div>
          <div className="bg-white border border-gray-200 p-6 rounded-xl text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">{analysisResult.vocabulary}%</div>
            <div className="text-gray-600">Vocabulary</div>
          </div>
          <div className="bg-white border border-gray-200 p-6 rounded-xl text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">{analysisResult.semanticContent}%</div>
            <div className="text-gray-600">Content</div>
          </div>
        </div>

        {/* Personalized Feedback */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <Sparkles className="h-5 w-5 text-blue-600" />
            <span>Personalized Feedback</span>
          </h3>
          <div className="space-y-3">
            {analysisResult.feedback.map((feedback: string, index: number) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <p className="text-gray-700">{feedback}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <button
            onClick={resetRecording}
            className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Try Another Story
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
          <h2 className="text-3xl font-bold text-gray-900">Speech Assessment</h2>
          <p className="text-gray-600">Story-telling and speech pattern analysis</p>
        </div>
      </div>

      {/* Story Prompt Selection */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Choose a Story Prompt</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {storyPrompts.map((prompt) => (
            <div
              key={prompt.id}
              onClick={() => setSelectedPrompt(prompt)}
              className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all ${
                selectedPrompt.id === prompt.id
                  ? 'border-blue-500 shadow-lg'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <img
                src={prompt.image}
                alt={prompt.title}
                className="w-full h-32 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 mb-1">{prompt.title}</h4>
                <p className="text-sm text-gray-600">{prompt.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Prompt Display */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/2">
            <img
              src={selectedPrompt.image}
              alt={selectedPrompt.title}
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>
          <div className="md:w-1/2 space-y-4">
            <h3 className="text-2xl font-bold text-gray-900">{selectedPrompt.title}</h3>
            <p className="text-gray-600 text-lg">{selectedPrompt.description}</p>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">Instructions:</h4>
              <ul className="text-blue-800 text-sm space-y-1">
                <li>• Look at the image carefully</li>
                <li>• Tell a story about what you see (maximum 30 seconds)</li>
                <li>• Speak naturally and describe details</li>
                <li>• Include characters, actions, and emotions</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Recording Interface */}
      <div className="bg-white border border-gray-200 rounded-xl p-8">
        <div className="text-center space-y-6">
          {!isRecording && !hasRecording && !isAnalyzing && (
            <>
              <h3 className="text-xl font-semibold text-gray-900">Ready to Record</h3>
              <p className="text-gray-600">Click the microphone to start recording your story</p>
              <button
                onClick={startRecording}
                className="bg-red-500 hover:bg-red-600 text-white p-6 rounded-full transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                <Mic className="h-8 w-8" />
              </button>
              <p className="text-sm text-gray-500">Maximum recording time: 30 seconds</p>
            </>
          )}

          {isRecording && (
            <>
              <h3 className="text-xl font-semibold text-red-600">Recording...</h3>
              <div className="text-4xl font-mono font-bold text-red-600">
                {formatTime(recordingTime)} / {formatTime(maxRecordingTime)}
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-red-500 h-2 rounded-full transition-all duration-1000"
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
              <h3 className="text-xl font-semibold text-green-600">Recording Complete!</h3>
              <div className="text-2xl font-semibold text-gray-900">
                Duration: {formatTime(recordingTime)}
              </div>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={analyzeRecording}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
                >
                  Analyze Speech
                </button>
                <button
                  onClick={resetRecording}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Record Again</span>
                </button>
              </div>
            </>
          )}

          {isAnalyzing && (
            <>
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto"></div>
              <h3 className="text-xl font-semibold text-blue-600">Analyzing Speech Patterns...</h3>
              <p className="text-gray-600">This may take a few moments</p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
                <p className="text-blue-800 text-sm">
                  Our AI is analyzing your speech for fluency, coherence, vocabulary usage, and content quality.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}