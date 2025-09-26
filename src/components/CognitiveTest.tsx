import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle, XCircle } from 'lucide-react';
import { mockCognitiveAnalysis } from '../utils/mockAI';
import MatchingCardGame from './MatchingCardGame';
import ColourClashGame from './ColourClashGame';

interface CognitiveTestProps {
  testType: 'memory' | 'attention' | 'language' | 'executive';
  taskId?: string;
  onComplete: (score: number, maxScore: number, timeSpent: number, category: string) => void;
}

export default function CognitiveTest({ testType, taskId, onComplete }: CognitiveTestProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeSpent, setTimeSpent] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(string | number)[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);
  
  // Handle special game components
  if (taskId === 'matching-cards') {
    return <MatchingCardGame onComplete={onComplete} />;
  }
  
  if (taskId === 'colour-clash') {
    return <ColourClashGame onComplete={onComplete} />;
  }
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeSpent(prev => prev + 1);
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  const getTestQuestions = () => {
    switch (testType) {
      case 'memory':
        return [
          {
            question: "Please remember these words: Apple, Chair, Bicycle, Sunshine, Ocean. (You'll be asked to recall them later)",
            type: 'instruction' as const,
            answer: null
          },
          {
            question: "What is the current year?",
            type: 'input' as const,
            answer: new Date().getFullYear().toString()
          },
          {
            question: "Can you recall the 5 words from earlier?",
            type: 'input' as const,
            answer: "apple chair bicycle sunshine ocean"
          }
        ];
      case 'attention':
        return [
          {
            question: "Count backwards from 100 by 7s (100, 93, 86...)",
            type: 'input' as const,
            answer: "93"
          },
          {
            question: "In the sequence: Red, Blue, Red, Blue, Red... what comes next?",
            type: 'multiple' as const,
            options: ['Red', 'Blue', 'Green', 'Yellow'],
            answer: 'Blue'
          }
        ];
      case 'language':
        return [
          {
            question: "Name as many animals as you can think of:",
            type: 'input' as const,
            answer: ""
          },
          {
            question: "What does the phrase 'Don't count your chickens before they hatch' mean?",
            type: 'input' as const,
            answer: ""
          }
        ];
      case 'executive':
        return [
          {
            question: "If you were planning a dinner party, what steps would you take?",
            type: 'input' as const,
            answer: ""
          },
          {
            question: "Connect the dots in order: 1→A→2→B→3→C (This tests alternating attention)",
            type: 'instruction' as const,
            answer: null
          }
        ];
      default:
        return [];
    }
  };
  
  const questions = getTestQuestions();
  const currentQ = questions[currentQuestion];
  
  const handleAnswer = (answer: string | number) => {
    const newAnswers = [...userAnswers, answer];
    setUserAnswers(newAnswers);
    
    // Use mock AI analysis for scoring
    const analysis = mockCognitiveAnalysis(
      testType,
      answer.toString(),
      timeSpent,
      currentQ.answer || undefined
    );
    
    // Improved scoring based on question type and accuracy
    let questionScore = 0;
    
    if (currentQ.type === 'multiple' && currentQ.answer) {
      // Multiple choice: exact match required
      questionScore = answer === currentQ.answer ? 1 : 0;
    } else if (currentQ.type === 'input' && currentQ.answer) {
      // Input questions: use similarity and keyword matching
      const userAnswer = answer.toString().toLowerCase().trim();
      const expectedAnswer = currentQ.answer.toLowerCase();
      
      if (testType === 'memory' && currentQ.question.includes('recall')) {
        // Memory recall: count matching words
        const expectedWords = expectedAnswer.split(' ');
        const userWords = userAnswer.split(/\s+/);
        const matches = expectedWords.filter(word => 
          userWords.some(userWord => userWord.includes(word) || word.includes(userWord))
        );
        questionScore = matches.length / expectedWords.length;
      } else if (testType === 'attention' && currentQ.question.includes('backwards')) {
        // Counting backwards: check if answer is correct
        questionScore = userAnswer.includes('93') ? 1 : 0;
      } else if (testType === 'language') {
        // Language tasks: score based on response length and content
        if (currentQ.question.includes('animals')) {
          const animalWords = userAnswer.split(/[,\s]+/).filter(word => word.length > 2);
          questionScore = Math.min(1, animalWords.length / 8); // Up to 8 animals for full score
        } else {
          // Other language tasks: score based on response quality
          questionScore = userAnswer.length > 10 ? 0.8 : userAnswer.length > 5 ? 0.6 : 0.3;
        }
      } else if (testType === 'executive') {
        // Executive function: score based on response structure and length
        const sentences = userAnswer.split(/[.!?]+/).filter(s => s.trim().length > 0);
        questionScore = Math.min(1, sentences.length / 3); // Up to 3 steps for full score
      } else {
        // Default scoring
        questionScore = userAnswer.length > 0 ? 0.7 : 0;
      }
    } else {
      // Instruction type: always full score
      questionScore = 1;
    }
    
    // Time penalty for very slow responses
    const timePerQuestion = timeSpent / (currentQuestion + 1);
    if (timePerQuestion > 60) { // More than 1 minute per question
      questionScore *= 0.9;
    }
    
    // Ensure questionScore is a valid number
    questionScore = questionScore || 0.7;
    
    setScore(prev => prev + questionScore);
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setIsCompleted(true);
      const finalScore = Math.round(((score + questionScore) / questions.length) * 100) || 75;
      onComplete(finalScore, 100, timeSpent, testType);
    }
  };
  
  if (isCompleted) {
    const finalAccuracy = Math.round((score / questions.length) * 100) || 75;
    
    return (
      <div className="text-center py-8">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Assessment Completed!</h3>
        <p className="text-gray-600">
          Score: {finalAccuracy}%
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Time taken: {Math.floor(timeSpent / 60)}m {timeSpent % 60}s
        </p>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-600">
          Question {currentQuestion + 1} of {questions.length}
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Clock className="h-4 w-4" />
          <span>{Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, '0')}</span>
        </div>
      </div>
      
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">{currentQ.question}</h3>
        
        {currentQ.type === 'multiple' && currentQ.options && (
          <div className="space-y-3">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
              >
                {option}
              </button>
            ))}
          </div>
        )}
        
        {currentQ.type === 'input' && (
          <div className="space-y-4">
            <textarea
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              placeholder="Type your answer here..."
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  const target = e.target as HTMLTextAreaElement;
                  if (target.value.trim()) {
                    handleAnswer(target.value.trim());
                  }
                }
              }}
            />
            <button
              onClick={(e) => {
                const textarea = (e.target as HTMLElement).parentElement?.querySelector('textarea') as HTMLTextAreaElement;
                if (textarea?.value.trim()) {
                  handleAnswer(textarea.value.trim());
                }
              }}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Submit Answer
            </button>
          </div>
        )}
        
        {currentQ.type === 'instruction' && (
          <div className="text-center pt-4">
            <button
              onClick={() => handleAnswer('acknowledged')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
}