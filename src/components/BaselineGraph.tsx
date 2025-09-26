import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { useAppContext } from '../context/AppContext';

export default function BaselineGraph() {
  const { state } = useAppContext();
  const { assessmentHistory, baselineScores } = state;

  // Generate baseline graph data with dementia risk progression
  const generateBaselineData = () => {
    if (assessmentHistory.length === 0) return [];

    // Sort assessments by date
    const sortedAssessments = [...assessmentHistory].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    return sortedAssessments.map((assessment, index) => {
      const date = new Date(assessment.date);
      
      return {
        session: `Session ${index + 1}`,
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        dementiaRisk: assessment.riskScore,
        cognitiveScore: assessment.score,
        memoryBaseline: baselineScores.memory,
        attentionBaseline: baselineScores.attention,
        languageBaseline: baselineScores.language,
        executiveBaseline: baselineScores.executive,
        speechBaseline: baselineScores.speech,
        memoryActual: assessment.categoryScores.memory,
        attentionActual: assessment.categoryScores.attention,
        languageActual: assessment.categoryScores.language,
        executiveActual: assessment.categoryScores.executive,
        speechActual: assessment.categoryScores.speech,
        overallPerformance: (
          assessment.categoryScores.memory +
          assessment.categoryScores.attention +
          assessment.categoryScores.language +
          assessment.categoryScores.executive +
          assessment.categoryScores.speech
        ) / 5
      };
    });
  };

  const baselineData = generateBaselineData();

  if (baselineData.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Baseline Progression</h3>
        <div className="text-center py-8 text-gray-500">
          <p>Complete assessments to see your baseline progression graph</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Dementia Risk & Performance Baseline</h3>
      
      {/* Risk Score Trend */}
      <div className="mb-8">
        <h4 className="text-md font-medium text-gray-700 mb-4">Dementia Risk Score Progression</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={baselineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="session" />
              <YAxis domain={[0, 100]} />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  `${value}${name.includes('Risk') ? '' : '%'}`, 
                  name === 'dementiaRisk' ? 'Dementia Risk Score' : 'Cognitive Performance'
                ]}
                labelFormatter={(label) => `Assessment: ${label}`}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="dementiaRisk"
                stroke="#ef4444"
                fill="#fecaca"
                fillOpacity={0.3}
                strokeWidth={3}
                name="Dementia Risk"
              />
              <Line
                type="monotone"
                dataKey="cognitiveScore"
                stroke="#22c55e"
                strokeWidth={2}
                name="Cognitive Performance"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cognitive Categories vs Baseline */}
      <div>
        <h4 className="text-md font-medium text-gray-700 mb-4">Cognitive Categories vs Baseline</h4>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={baselineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="session" />
              <YAxis domain={[0, 100]} />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  `${value}%`, 
                  name.includes('Baseline') ? `${name.replace('Baseline', '')} Baseline` : 
                  name.includes('Actual') ? `${name.replace('Actual', '')} Current` : name
                ]}
                labelFormatter={(label) => `Assessment: ${label}`}
              />
              <Legend />
              
              {/* Baseline lines (dashed) */}
              <Line 
                type="monotone" 
                dataKey="memoryBaseline" 
                stroke="#94a3b8" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Memory Baseline"
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="attentionBaseline" 
                stroke="#94a3b8" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Attention Baseline"
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="languageBaseline" 
                stroke="#94a3b8" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Language Baseline"
                dot={false}
              />
              
              {/* Actual performance lines */}
              <Line 
                type="monotone" 
                dataKey="memoryActual" 
                stroke="#ef4444" 
                strokeWidth={2}
                name="Memory"
              />
              <Line 
                type="monotone" 
                dataKey="attentionActual" 
                stroke="#f97316" 
                strokeWidth={2}
                name="Attention"
              />
              <Line 
                type="monotone" 
                dataKey="languageActual" 
                stroke="#eab308" 
                strokeWidth={2}
                name="Language"
              />
              <Line 
                type="monotone" 
                dataKey="executiveActual" 
                stroke="#22c55e" 
                strokeWidth={2}
                name="Executive"
              />
              <Line 
                type="monotone" 
                dataKey="speechActual" 
                stroke="#8b5cf6" 
                strokeWidth={2}
                name="Speech"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-3 bg-red-50 rounded-lg">
          <div className="text-lg font-bold text-red-600">
            {baselineData[baselineData.length - 1]?.dementiaRisk || 0}
          </div>
          <div className="text-sm text-red-700">Current Risk</div>
        </div>
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <div className="text-lg font-bold text-green-600">
            {Math.round(baselineData[baselineData.length - 1]?.overallPerformance || 0)}%
          </div>
          <div className="text-sm text-green-700">Overall Performance</div>
        </div>
        <div className="text-center p-3 bg-blue-50 rounded-lg">
          <div className="text-lg font-bold text-blue-600">
            {baselineData.length}
          </div>
          <div className="text-sm text-blue-700">Total Sessions</div>
        </div>
        <div className="text-center p-3 bg-purple-50 rounded-lg">
          <div className="text-lg font-bold text-purple-600">
            {baselineData.length > 1 ? 
              (baselineData[baselineData.length - 1].dementiaRisk < baselineData[0].dementiaRisk ? '↓' : '↑') : '→'
            }
          </div>
          <div className="text-sm text-purple-700">Risk Trend</div>
        </div>
      </div>
    </div>
  );
}