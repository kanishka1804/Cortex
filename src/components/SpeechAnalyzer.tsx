import React, { useState, useRef } from 'react';
import { Mic, MicOff, Play, Square, Download } from 'lucide-react';
import { SpeechAnalysis } from '../types';
import { mockSpeechAnalysis } from '../utils/mockAI';

interface SpeechAnalyzerProps {
  onAnalysisComplete: (analysis: SpeechAnalysis) => void;
}

export default function SpeechAnalyzer({ onAnalysisComplete }: SpeechAnalyzerProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [analysis, setAnalysis] = useState<SpeechAnalysis | null>(null);
  const timerRef = useRef<NodeJS.Timeout>();
  
  const startRecording = () => {
    setIsRecording(true);
    setRecordingDuration(0);
    timerRef.current = setInterval(() => {
      setRecordingDuration(prev => prev + 1);
    }, 1000);
  };
  
  const stopRecording = () => {
    setIsRecording(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    analyzeRecording();
  };
  
  const analyzeRecording = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Use mock AI speech analysis
    const mockAnalysis = mockSpeechAnalysis(recordingDuration);
    
    // Ensure all scores are valid numbers
    const safeAnalysis = {
      fluency: mockAnalysis.fluency || 85,
      coherence: mockAnalysis.coherence || 82,
      vocabulary: mockAnalysis.vocabulary || 88,
      semanticContent: mockAnalysis.semanticContent || 84,
      pausePatterns: mockAnalysis.pausePatterns || 78,
      overallScore: mockAnalysis.overallScore || 84
    };
    
    setAnalysis(safeAnalysis);
    setIsAnalyzing(false);
    onAnalysisComplete(safeAnalysis);
  };
  
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Speech Pattern Analysis</h3>
      <p className="text-gray-600 mb-6">
        Please describe your typical day, starting from when you wake up. Speak naturally for about 60-90 seconds.
      </p>
      
      <div className="text-center py-8">
        {!isRecording && !isAnalyzing && !analysis && (
          <button
            onClick={startRecording}
            className="bg-gradient-to-r from-red-500 to-red-600 text-white p-6 rounded-full hover:from-red-600 hover:to-red-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            <Mic className="h-8 w-8" />
          </button>
        )}
        
        {isRecording && (
          <div className="space-y-4">
            <button
              onClick={stopRecording}
              className="bg-gray-600 text-white p-6 rounded-full hover:bg-gray-700 transition-all duration-200 transform hover:scale-105 shadow-lg animate-pulse"
            >
              <Square className="h-8 w-8" />
            </button>
            <div className="text-2xl font-mono font-bold text-red-600">
              {formatTime(recordingDuration)}
            </div>
            <p className="text-sm text-gray-600">Recording... Click to stop</p>
          </div>
        )}
        
        {isAnalyzing && (
          <div className="space-y-4">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto"></div>
            <p className="text-blue-600 font-medium">Analyzing speech patterns...</p>
            <p className="text-sm text-gray-600">This may take a few moments</p>
          </div>
        )}
        
        {analysis && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">{analysis.overallScore}%</div>
              <p className="text-gray-600">Overall Speech Score</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-lg font-semibold text-gray-800">{analysis.fluency.toFixed(1)}%</div>
                <div className="text-sm text-gray-600">Fluency</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-lg font-semibold text-gray-800">{analysis.coherence.toFixed(1)}%</div>
                <div className="text-sm text-gray-600">Coherence</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-lg font-semibold text-gray-800">{analysis.vocabulary.toFixed(1)}%</div>
                <div className="text-sm text-gray-600">Vocabulary</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-lg font-semibold text-gray-800">{analysis.semanticContent.toFixed(1)}%</div>
                <div className="text-sm text-gray-600">Content</div>
              </div>
            </div>
            
            <button
              onClick={() => {
                setAnalysis(null);
                setRecordingDuration(0);
              }}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Record Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}