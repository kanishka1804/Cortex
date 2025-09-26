import React from 'react';
import { AlertTriangle, Shield, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface RiskScoreDisplayProps {
  className?: string;
}

export default function RiskScoreDisplay({ className = '' }: RiskScoreDisplayProps) {
  const { state } = useAppContext();
  const { overallRiskScore, categoryScores } = state;
  
  const getRiskLevel = (score: number): 'low' | 'moderate' | 'high' => {
    if (score < 30) return 'low';
    if (score < 60) return 'moderate';
    return 'high';
  };
  
  const riskLevel = getRiskLevel(overallRiskScore);
  
  const riskConfig = {
    low: {
      color: 'text-green-700',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      icon: Shield,
      label: 'Low Risk',
      description: 'Cognitive performance within normal range'
    },
    moderate: {
      color: 'text-yellow-700',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      icon: AlertTriangle,
      label: 'Moderate Risk',
      description: 'Some cognitive changes detected - monitoring recommended'
    },
    high: {
      color: 'text-red-700',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      icon: AlertCircle,
      label: 'High Risk',
      description: 'Significant cognitive changes - clinical evaluation recommended'
    }
  };
  
  const config = riskConfig[riskLevel];
  const Icon = config.icon;
  
  return (
    <div className={`space-y-6 ${className}`}>
      {/* Overall Risk Score */}
      <div className={`rounded-xl border p-6 ${config.bgColor} ${config.borderColor}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Icon className={`h-8 w-8 ${config.color}`} />
            <div>
              <h3 className={`text-xl font-bold ${config.color}`}>Dementia Risk Score</h3>
              <p className={`text-sm ${config.color.replace('700', '600')}`}>{config.description}</p>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-4xl font-bold ${config.color}`}>{overallRiskScore}</div>
            <div className={`text-sm font-medium ${config.color}`}>/ 100</div>
          </div>
        </div>
        
        <div className="w-full bg-white rounded-full h-3 overflow-hidden">
          <div
            className={`h-full transition-all duration-1000 ${
              riskLevel === 'low' ? 'bg-green-500' :
              riskLevel === 'moderate' ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${overallRiskScore}%` }}
          />
        </div>
        
        <div className="flex justify-between text-xs text-gray-600 mt-2">
          <span>Low Risk</span>
          <span>Moderate Risk</span>
          <span>High Risk</span>
        </div>
      </div>
      
      {/* Category Scores */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Latest Category Scores</h4>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {Object.entries(categoryScores).map(([category, score]) => {
            const categoryRisk = getRiskLevel(100 - score); // Invert for display
            const categoryColor = 
              categoryRisk === 'low' ? 'text-green-600' :
              categoryRisk === 'moderate' ? 'text-yellow-600' : 'text-red-600';
            
            return (
              <div key={category} className="text-center p-4 bg-gray-50 rounded-lg">
                <div className={`text-2xl font-bold ${categoryColor}`}>
                  {score}%
                </div>
                <div className="text-sm text-gray-600 capitalize font-medium">
                  {category}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      categoryRisk === 'low' ? 'bg-green-500' :
                      categoryRisk === 'moderate' ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}