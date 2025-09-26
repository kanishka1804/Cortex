import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { useAppContext } from '../context/AppContext';

export default function PerformanceChart() {
  const { state } = useAppContext();
  const { categoryScores, baselineScores, assessmentHistory } = state;
  
  // Prepare data for comparison chart
  const comparisonData = [
    {
      category: 'Memory',
      baseline: baselineScores.memory,
      current: categoryScores.memory,
      difference: categoryScores.memory - baselineScores.memory
    },
    {
      category: 'Attention',
      baseline: baselineScores.attention,
      current: categoryScores.attention,
      difference: categoryScores.attention - baselineScores.attention
    },
    {
      category: 'Language',
      baseline: baselineScores.language,
      current: categoryScores.language,
      difference: categoryScores.language - baselineScores.language
    },
    {
      category: 'Executive',
      baseline: baselineScores.executive,
      current: categoryScores.executive,
      difference: categoryScores.executive - baselineScores.executive
    },
    {
      category: 'Speech',
      baseline: baselineScores.speech,
      current: categoryScores.speech,
      difference: categoryScores.speech - baselineScores.speech
    }
  ];
  
  // Prepare data for trend chart (last 10 assessments)
  const trendData = assessmentHistory
    .slice(0, 10)
    .reverse()
    .map((assessment, index) => ({
      assessment: `Test ${index + 1}`,
      date: new Date(assessment.date).toLocaleDateString(),
      riskScore: assessment.riskScore,
      memory: assessment.categoryScores.memory,
      attention: assessment.categoryScores.attention,
      language: assessment.categoryScores.language,
      executive: assessment.categoryScores.executive,
      speech: assessment.categoryScores.speech
    }));
  
  // Radar chart data
  const radarData = [
    {
      category: 'Memory',
      baseline: baselineScores.memory,
      current: categoryScores.memory,
      fullMark: 100
    },
    {
      category: 'Attention',
      baseline: baselineScores.attention,
      current: categoryScores.attention,
      fullMark: 100
    },
    {
      category: 'Language',
      baseline: baselineScores.language,
      current: categoryScores.language,
      fullMark: 100
    },
    {
      category: 'Executive',
      baseline: baselineScores.executive,
      current: categoryScores.executive,
      fullMark: 100
    },
    {
      category: 'Speech',
      baseline: baselineScores.speech,
      current: categoryScores.speech,
      fullMark: 100
    }
  ];
  
  return (
    <div className="space-y-8">
      {/* Baseline vs Current Comparison */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Baseline vs Current Performance</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={comparisonData}>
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
              <Line 
                type="monotone" 
                dataKey="baseline" 
                stroke="#94a3b8" 
                strokeWidth={3}
                strokeDasharray="5 5"
                name="Baseline"
              />
              <Line 
                type="monotone" 
                dataKey="current" 
                stroke="#3b82f6" 
                strokeWidth={3}
                name="Current"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Radar Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Cognitive Profile Overview</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="category" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar
                name="Baseline"
                dataKey="baseline"
                stroke="#94a3b8"
                fill="#94a3b8"
                fillOpacity={0.1}
                strokeWidth={2}
                strokeDasharray="5 5"
              />
              <Radar
                name="Current"
                dataKey="current"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Assessment History Trend */}
      {trendData.length > 1 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Assessment History Trend</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="assessment" />
                <YAxis domain={[0, 100]} />
                <Tooltip 
                  labelFormatter={(label) => `Assessment: ${label}`}
                  formatter={(value: number, name: string) => [
                    `${value}${name === 'riskScore' ? '' : '%'}`, 
                    name === 'riskScore' ? 'Risk Score' : name.charAt(0).toUpperCase() + name.slice(1)
                  ]}
                />
                <Legend />
                <Line type="monotone" dataKey="memory" stroke="#ef4444" strokeWidth={2} />
                <Line type="monotone" dataKey="attention" stroke="#f97316" strokeWidth={2} />
                <Line type="monotone" dataKey="language" stroke="#eab308" strokeWidth={2} />
                <Line type="monotone" dataKey="executive" stroke="#22c55e" strokeWidth={2} />
                <Line type="monotone" dataKey="speech" stroke="#8b5cf6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
      
      {/* Performance Changes Summary */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Changes from Baseline</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {comparisonData.map((item) => (
            <div key={item.category} className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-sm font-medium text-gray-600 mb-2">{item.category}</div>
              <div className={`text-2xl font-bold ${
                item.difference > 5 ? 'text-green-600' :
                item.difference < -5 ? 'text-red-600' : 'text-gray-600'
              }`}>
                {item.difference > 0 ? '+' : ''}{item.difference.toFixed(1)}%
              </div>
              <div className="text-xs text-gray-500">
                {item.baseline}% → {item.current}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}