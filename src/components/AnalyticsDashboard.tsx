import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Brain, Calendar, BarChart3, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar } from 'recharts';
import { useAppContext } from '../context/AppContext';
import { detectDeviations } from '../utils/localStorage';

interface AnalyticsDashboardProps {
  onBack: () => void;
}

export default function AnalyticsDashboard({ onBack }: AnalyticsDashboardProps) {
  const [selectedTimeframe, setSelectedTimeframe] = useState('month');
  const { state } = useAppContext();
  const { categoryScores, baselineScores, assessmentHistory, overallRiskScore } = state;

  // Detect deviations from baseline
  const deviations = detectDeviations(categoryScores, baselineScores);
  
  // Prepare trend data
  const trendData = assessmentHistory
    .slice(0, 10)
    .reverse()
    .map((assessment, index) => ({
      assessment: `Test ${index + 1}`,
      date: new Date(assessment.date).toLocaleDateString(),
      riskScore: assessment.riskScore,
      overallScore: assessment.score,
      memory: assessment.categoryScores.memory,
      attention: assessment.categoryScores.attention,
      language: assessment.categoryScores.language,
      executive: assessment.categoryScores.executive,
      speech: assessment.categoryScores.speech
    }));

  // Performance comparison data
  const comparisonData = [
    {
      category: 'Memory',
      baseline: baselineScores.memory,
      current: categoryScores.memory,
      change: categoryScores.memory - baselineScores.memory
    },
    {
      category: 'Attention',
      baseline: baselineScores.attention,
      current: categoryScores.attention,
      change: categoryScores.attention - baselineScores.attention
    },
    {
      category: 'Language',
      baseline: baselineScores.language,
      current: categoryScores.language,
      change: categoryScores.language - baselineScores.language
    },
    {
      category: 'Executive',
      baseline: baselineScores.executive,
      current: categoryScores.executive,
      change: categoryScores.executive - baselineScores.executive
    },
    {
      category: 'Speech',
      baseline: baselineScores.speech,
      current: categoryScores.speech,
      change: categoryScores.speech - baselineScores.speech
    }
  ];

  // Risk assessment over time
  const riskTrendData = assessmentHistory
    .slice(0, 8)
    .reverse()
    .map((assessment, index) => ({
      date: new Date(assessment.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      risk: assessment.riskScore,
      performance: assessment.score
    }));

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
          <h2 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h2>
          <p className="text-gray-600">Comprehensive cognitive health analysis and trends</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Current Risk Score</p>
              <p className={`text-3xl font-bold ${
                overallRiskScore < 30 ? 'text-green-600' :
                overallRiskScore < 60 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {overallRiskScore}
              </p>
            </div>
            <Brain className={`h-8 w-8 ${
              overallRiskScore < 30 ? 'text-green-600' :
              overallRiskScore < 60 ? 'text-yellow-600' : 'text-red-600'
            }`} />
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Assessments This Month</p>
              <p className="text-3xl font-bold text-blue-600">
                {assessmentHistory.filter(a => 
                  new Date(a.date) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
                ).length}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Performance Trend</p>
              <div className="flex items-center space-x-2">
                <p className="text-3xl font-bold text-gray-900">
                  {assessmentHistory.length > 1 ? 
                    (assessmentHistory[0].score > assessmentHistory[1].score ? '+' : '') +
                    Math.round(assessmentHistory[0].score - assessmentHistory[1].score) : '0'
                  }%
                </p>
                {assessmentHistory.length > 1 && assessmentHistory[0].score > assessmentHistory[1].score ? (
                  <TrendingUp className="h-5 w-5 text-green-600" />
                ) : (
                  <TrendingDown className="h-5 w-5 text-red-600" />
                )}
              </div>
            </div>
            <Activity className="h-8 w-8 text-purple-600" />
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Deviations Detected</p>
              <p className={`text-3xl font-bold ${
                deviations.length === 0 ? 'text-green-600' :
                deviations.length <= 2 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {deviations.length}
              </p>
            </div>
            <AlertTriangle className={`h-8 w-8 ${
              deviations.length === 0 ? 'text-green-600' :
              deviations.length <= 2 ? 'text-yellow-600' : 'text-red-600'
            }`} />
          </div>
        </div>
      </div>

      {/* Deviation Alerts */}
      {deviations.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-yellow-900 mb-4 flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5" />
            <span>Performance Deviations Detected</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {deviations.map((deviation, index) => (
              <div key={index} className="bg-white border border-yellow-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-gray-900 capitalize">{deviation.category}</h4>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    deviation.severity === 'high' ? 'bg-red-100 text-red-800' :
                    deviation.severity === 'moderate' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-orange-100 text-orange-800'
                  }`}>
                    {deviation.severity}
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  <p>Baseline: {deviation.baseline}% → Current: {deviation.current}%</p>
                  <p className="text-red-600 font-medium">
                    Decline: {Math.round(deviation.deviation)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Performance Trends */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Performance Trends</h3>
          <div className="flex space-x-2">
            {['week', 'month', '3months'].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedTimeframe(period)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  selectedTimeframe === period
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {period === 'week' ? 'Week' : period === 'month' ? 'Month' : '3 Months'}
              </button>
            ))}
          </div>
        </div>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="assessment" />
              <YAxis domain={[0, 100]} />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  `${value}%`, 
                  name.charAt(0).toUpperCase() + name.slice(1)
                ]}
              />
              <Legend />
              <Line type="monotone" dataKey="memory" stroke="#ef4444" strokeWidth={2} name="Memory" />
              <Line type="monotone" dataKey="attention" stroke="#f97316" strokeWidth={2} name="Attention" />
              <Line type="monotone" dataKey="language" stroke="#eab308" strokeWidth={2} name="Language" />
              <Line type="monotone" dataKey="executive" stroke="#22c55e" strokeWidth={2} name="Executive" />
              <Line type="monotone" dataKey="speech" stroke="#8b5cf6" strokeWidth={2} name="Speech" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Risk Score Trend */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Risk Score Progression</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={riskTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis domain={[0, 100]} />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  `${value}${name === 'risk' ? '' : '%'}`, 
                  name === 'risk' ? 'Risk Score' : 'Performance Score'
                ]}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="risk" 
                stroke="#ef4444" 
                strokeWidth={3}
                name="Risk Score"
              />
              <Line 
                type="monotone" 
                dataKey="performance" 
                stroke="#22c55e" 
                strokeWidth={2}
                name="Performance Score"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Baseline Comparison */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Baseline vs Current Performance</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis domain={[0, 100]} />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  `${value}%`, 
                  name === 'baseline' ? 'Baseline Score' : 'Current Score'
                ]}
              />
              <Legend />
              <Bar dataKey="baseline" fill="#94a3b8" name="Baseline" />
              <Bar dataKey="current" fill="#3b82f6" name="Current" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Performance Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {comparisonData.map((item) => (
            <div key={item.category} className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-sm font-medium text-gray-600 mb-2">{item.category}</div>
              <div className={`text-2xl font-bold mb-1 ${
                item.change > 5 ? 'text-green-600' :
                item.change < -5 ? 'text-red-600' : 'text-gray-600'
              }`}>
                {item.change > 0 ? '+' : ''}{item.change.toFixed(1)}%
              </div>
              <div className="text-xs text-gray-500">
                {item.baseline}% → {item.current}%
              </div>
              <div className="mt-2">
                {item.change > 5 ? (
                  <CheckCircle className="h-4 w-4 text-green-600 mx-auto" />
                ) : item.change < -5 ? (
                  <AlertTriangle className="h-4 w-4 text-red-600 mx-auto" />
                ) : (
                  <div className="h-4 w-4 bg-gray-300 rounded-full mx-auto" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}