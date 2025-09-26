import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface ColourClashGameProps {
  onComplete: (score: number, maxScore: number, timeSpent: number, category: string) => void;
}

interface ColorWord {
  word: string;
  color: string;
  isCongruent: boolean;
}

const colors = [
  { name: 'red', hex: '#ef4444' },
  { name: 'blue', hex: '#3b82f6' },
  { name: 'green', hex: '#22c55e' },
  { name: 'yellow', hex: '#eab308' },
  { name: 'purple', hex: '#a855f7' },
  { name: 'orange', hex: '#f97316' }
];

export default function ColourClashGame({ onComplete }: ColourClashGameProps) {
  const [currentItem, setCurrentItem] = useState<ColorWord | null>(null);
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [timeSpent, setTimeSpent] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [reactionTimes, setReactionTimes] = useState<number[]>([]);
  const [questionStartTime, setQuestionStartTime] = useState<number>(0);

  const maxQuestions = 10;

  useEffect(() => {
    generateNewItem();
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameStarted && !gameCompleted) {
      timer = setInterval(() => {
        setTimeSpent(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [gameStarted, gameCompleted]);

  useEffect(() => {
    if (totalQuestions >= maxQuestions) {
      setGameCompleted(true);
      const accuracy = score / totalQuestions;
      const avgReactionTime = reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length;
      
      // Score based on accuracy and reaction time
      let finalScore = accuracy * 100;
      if (avgReactionTime < 1500) finalScore *= 1.2; // Bonus for fast responses
      else if (avgReactionTime > 3000) finalScore *= 0.8; // Penalty for slow responses
      
      finalScore = Math.min(100, Math.max(0, Math.round(finalScore)));
      
      setTimeout(() => {
        onComplete(finalScore, 100, timeSpent, 'executive');
      }, 1500);
    }
  }, [totalQuestions, score, reactionTimes, timeSpent, onComplete]);

  const generateNewItem = () => {
    const wordColor = colors[Math.floor(Math.random() * colors.length)];
    const displayColor = colors[Math.floor(Math.random() * colors.length)];
    
    const isCongruent = wordColor.name === displayColor.name;
    
    setCurrentItem({
      word: wordColor.name,
      color: displayColor.hex,
      isCongruent
    });
    
    setQuestionStartTime(Date.now());
    setFeedback(null);
  };

  const handleColorChoice = (chosenColor: string) => {
    if (!gameStarted) setGameStarted(true);
    if (!currentItem) return;

    const reactionTime = Date.now() - questionStartTime;
    setReactionTimes(prev => [...prev, reactionTime]);

    // Fix: Compare the chosen color name with the actual color of the displayed word
    const correctColorName = colors.find(c => c.hex === currentItem.color)?.name;
    const chosenColorName = colors.find(c => c.hex === chosenColor)?.name;
    const isCorrect = chosenColorName === correctColorName;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
      setFeedback('correct');
    } else {
      setFeedback('incorrect');
    }
    
    setTotalQuestions(prev => prev + 1);
    
    setTimeout(() => {
      if (totalQuestions + 1 < maxQuestions) {
        generateNewItem();
      }
    }, 1000);
  };

  if (gameCompleted) {
    const accuracy = (score / totalQuestions);
    const avgReactionTime = Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length) || 1200;
    
    // Improved scoring based on accuracy and reaction time
    let finalScore = accuracy * 100;
    
    // Reaction time bonuses/penalties
    if (avgReactionTime < 1000) {
      finalScore *= 1.2; // 20% bonus for very fast responses
    } else if (avgReactionTime < 1500) {
      finalScore *= 1.1; // 10% bonus for fast responses
    } else if (avgReactionTime > 3000) {
      finalScore *= 0.8; // 20% penalty for slow responses
    } else if (avgReactionTime > 2000) {
      finalScore *= 0.9; // 10% penalty for moderately slow responses
    }
    
    finalScore = Math.min(100, Math.max(0, Math.round(finalScore))) || 75;
    
    return (
      <div className="text-center py-8">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Assessment Completed!</h3>
        <div className="space-y-2 text-gray-600">
          <p>Correct Answers: {score}/{totalQuestions}</p>
          <p>Accuracy: {Math.round(accuracy * 100) || 75}%</p>
          <p>Average Reaction Time: {avgReactionTime}ms</p>
          <p>Total Time: {Math.floor(timeSpent / 60)}m {timeSpent % 60}s</p>
          <p className="text-lg font-semibold text-blue-600">Final Score: {finalScore}%</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-600">
          Question {totalQuestions + 1}/{maxQuestions} | Score: {score}/{totalQuestions}
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Clock className="h-4 w-4" />
          <span>{Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, '0')}</span>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-8">
        <h3 className="text-lg font-medium text-gray-900 mb-6 text-center">
          Click the button that matches the COLOR of the word (ignore what the word says)
        </h3>
        
        {currentItem && (
          <div className="text-center mb-8">
            <div 
              className="text-6xl font-bold mb-6"
              style={{ color: currentItem.color }}
            >
              {currentItem.word.toUpperCase()}
            </div>
            
            {feedback && (
              <div className={`flex items-center justify-center space-x-2 mb-4 ${
                feedback === 'correct' ? 'text-green-600' : 'text-red-600'
              }`}>
                {feedback === 'correct' ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <AlertCircle className="h-5 w-5" />
                )}
                <span className="font-medium">
                  {feedback === 'correct' ? 'Correct!' : 'Incorrect'}
                </span>
              </div>
            )}
          </div>
        )}
        
        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
          {colors.map((color) => (
            <button
              key={color.name}
              onClick={() => handleColorChoice(color.hex)}
              disabled={feedback !== null}
              className={`
                py-4 px-6 rounded-lg border-2 font-medium transition-all duration-200 transform hover:scale-105
                ${feedback !== null ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:shadow-lg'}
              `}
              style={{ 
                backgroundColor: color.hex,
                borderColor: color.hex,
                color: color.name === 'yellow' ? '#000' : '#fff'
              }}
            >
              {color.name.charAt(0).toUpperCase() + color.name.slice(1)}
            </button>
          ))}
        </div>
        
        <p className="text-sm text-gray-600 text-center mt-6">
          This is a Stroop test - ignore what the word says and focus on the color it's displayed in!
        </p>
      </div>
    </div>
  );
}