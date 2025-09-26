import React from 'react';
import { Clock, Users, TrendingUp, CheckCircle } from 'lucide-react';

interface AssessmentCardProps {
  title: string;
  description: string;
  duration: number;
  difficulty: 'easy' | 'medium' | 'hard';
  completed?: boolean;
  lastScore?: number;
  onClick: () => void;
}

const difficultyColors = {
  easy: 'bg-green-100 text-green-800 border-green-200',
  medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  hard: 'bg-red-100 text-red-800 border-red-200'
};

const difficultyLabels = {
  easy: '⭐ Easy',
  medium: '⭐⭐ Medium', 
  hard: '⭐⭐⭐ Hard'
};

export default function AssessmentCard({
  title,
  description,
  duration,
  difficulty,
  completed,
  lastScore,
  onClick
}: AssessmentCardProps) {
  return (
    <div 
      className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:border-blue-300 cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
              {title}
            </h3>
            {completed && (
              <CheckCircle className="h-5 w-5 text-green-500" />
            )}
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{duration} min</span>
          </div>
          
          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${difficultyColors[difficulty]}`}>
            {difficultyLabels[difficulty]}
          </span>
        </div>
        
        {lastScore && (
          <div className="flex items-center space-x-1 text-sm">
            <TrendingUp className="h-4 w-4 text-blue-600" />
            <span className="font-medium text-blue-600">{lastScore}%</span>
          </div>
        )}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <button className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-2 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-teal-700 transition-all duration-200 transform hover:scale-105">
          {completed ? 'Play Again' : 'Start Game'}
        </button>
      </div>
    </div>
  );
}