import React, { useState } from 'react';
import { ArrowLeft, Trophy, Star, Clock, Zap, Target, Brain } from 'lucide-react';
import AssessmentCard from './AssessmentCard';
import { cognitiveTasks } from '../data/tasks';
import { useAppContext } from '../context/AppContext';

interface GameRoomProps {
  onStartAssessment: (taskId: string) => void;
  onBack: () => void;
}

const gameCategories = {
  memory: { icon: Brain, color: 'from-purple-500 to-purple-600', name: 'Memory Games' },
  attention: { icon: Target, color: 'from-blue-500 to-blue-600', name: 'Focus Games' },
  language: { icon: Zap, color: 'from-green-500 to-green-600', name: 'Word Games' },
  executive: { icon: Trophy, color: 'from-red-500 to-red-600', name: 'Challenge Games' }
};

export default function GameRoom({ onStartAssessment, onBack }: GameRoomProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { state } = useAppContext();
  const { assessmentHistory } = state;

  const filteredTasks = selectedCategory === 'all' 
    ? cognitiveTasks 
    : cognitiveTasks.filter(task => task.type === selectedCategory);

  const getCompletedCount = (category: string) => {
    if (category === 'all') return assessmentHistory.length;
    return assessmentHistory.filter(a => 
      a.tasks.some(t => {
        const task = cognitiveTasks.find(ct => ct.id === t.taskId);
        return task?.type === category;
      })
    ).length;
  };

  const getTotalGames = (category: string) => {
    if (category === 'all') return cognitiveTasks.length;
    return cognitiveTasks.filter(t => t.type === category).length;
  };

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
          <h2 className="text-2xl font-bold text-gray-900">
            All Cognitive Assessments
          </h2>
          <p className="text-gray-600">Complete interactive cognitive assessments to monitor your mental health</p>
        </div>
      </div>

      {/* Game Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 p-4 rounded-xl">
          <div className="flex items-center space-x-2">
            <Trophy className="h-6 w-6 text-blue-600" />
            <div>
              <div className="text-2xl font-bold text-gray-900">{assessmentHistory.length}</div>
              <div className="text-sm text-gray-600">Assessments</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white border border-gray-200 p-4 rounded-xl">
          <div className="flex items-center space-x-2">
            <Star className="h-6 w-6 text-green-600" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {assessmentHistory.length > 0 
                  ? Math.round(assessmentHistory.reduce((sum, a) => sum + a.score, 0) / assessmentHistory.length)
                  : 0}%
              </div>
              <div className="text-sm text-gray-600">Avg Score</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white border border-gray-200 p-4 rounded-xl">
          <div className="flex items-center space-x-2">
            <Clock className="h-6 w-6 text-purple-600" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {Math.round(assessmentHistory.reduce((sum, a) => sum + a.duration, 0) / 60)}
              </div>
              <div className="text-sm text-gray-600">Total Minutes</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white border border-gray-200 p-4 rounded-xl">
          <div className="flex items-center space-x-2">
            <Zap className="h-6 w-6 text-orange-600" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {assessmentHistory.filter(a => a.score >= 80).length}
              </div>
              <div className="text-sm text-gray-600">High Scores</div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-full font-medium transition-all ${
            selectedCategory === 'all'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All Assessments ({getTotalGames('all')})
        </button>
        
        {Object.entries(gameCategories).map(([category, config]) => {
          const Icon = config.icon;
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{config.name} ({getTotalGames(category)})</span>
            </button>
          );
        })}
      </div>

      {/* Assessments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTasks.map((task) => (
          <AssessmentCard
            key={task.id}
            title={task.name}
            description={task.description}
            duration={task.estimatedTime}
            difficulty={task.difficulty}
            onClick={() => onStartAssessment(task.id)}
            completed={assessmentHistory.some(a => 
              a.tasks.some(t => t.taskId === task.id)
            )}
            lastScore={assessmentHistory
              .flatMap(a => a.tasks)
              .find(t => t.taskId === task.id)
              ?.accuracy ? Math.round(assessmentHistory
              .flatMap(a => a.tasks)
              .find(t => t.taskId === task.id)!.accuracy * 100) : undefined
            }
          />
        ))}
      </div>

      {/* Progress Section */}
      {assessmentHistory.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <Trophy className="h-5 w-5 text-blue-600" />
            <span>Your Progress</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-white rounded-lg border border-blue-200">
              <div className="text-2xl mb-1">🎯</div>
              <div className="text-sm font-medium text-gray-700">First Assessment</div>
              <div className="text-xs text-gray-500">Completed</div>
            </div>
            
            {assessmentHistory.length >= 5 && (
              <div className="text-center p-3 bg-white rounded-lg border border-blue-200">
                <div className="text-2xl mb-1">🔥</div>
                <div className="text-sm font-medium text-gray-700">Regular User</div>
                <div className="text-xs text-gray-500">5+ Assessments</div>
              </div>
            )}
            
            {assessmentHistory.some(a => a.score >= 90) && (
              <div className="text-center p-3 bg-white rounded-lg border border-blue-200">
                <div className="text-2xl mb-1">⭐</div>
                <div className="text-sm font-medium text-gray-700">High Scorer</div>
                <div className="text-xs text-gray-500">90%+ Score</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}