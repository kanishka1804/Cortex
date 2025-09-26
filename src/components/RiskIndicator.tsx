import React from 'react';
import { AlertCircle, Shield, AlertTriangle } from 'lucide-react';

interface RiskIndicatorProps {
  level: 'low' | 'moderate' | 'high';
  score: number;
  className?: string;
}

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

export default function RiskIndicator({ level, score, className = '' }: RiskIndicatorProps) {
  const config = riskConfig[level];
  const Icon = config.icon;
  
  return (
    <div className={`rounded-lg border p-4 ${config.bgColor} ${config.borderColor} ${className}`}>
      <div className="flex items-center space-x-3">
        <Icon className={`h-6 w-6 ${config.color}`} />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className={`font-semibold ${config.color}`}>{config.label}</h3>
            <span className={`text-2xl font-bold ${config.color}`}>{score}%</span>
          </div>
          <p className={`text-sm mt-1 ${config.color.replace('700', '600')}`}>
            {config.description}
          </p>
        </div>
      </div>
    </div>
  );
}