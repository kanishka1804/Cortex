import React, { useState } from 'react';
import { ArrowLeft, User, Calendar, TrendingUp, AlertTriangle, CheckCircle, Clock, Brain, Mic, MessageCircle, MapPin, Share2, Download, X, Users, Target, Activity } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface CaregiverDashboardProps {
  onBack: () => void;
  onNavigate: (view: 'community' | 'analytics') => void;
}

export default function CaregiverDashboard({ onBack, onNavigate }: CaregiverDashboardProps) {
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');
  const { state } = useAppContext();
  const { assessmentHistory, categoryScores, overallRiskScore } = state;

  // Mock patient data
  const patientName = "Robert Johnson";
  const patientAge = 72;
  const relationshipToCaregiver = "Father";

  // Calculate weekly progress
  const weeklyAssessments = assessmentHistory.filter(a => 
    new Date(a.date) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  );

  const weeklyGoal = 7; // 7 sessions per week
  const completedSessions = weeklyAssessments.length;
  const weeklyProgress = Math.round((completedSessions / weeklyGoal) * 100);

  const riskLevel = overallRiskScore < 30 ? 'low' : overallRiskScore < 60 ? 'moderate' : 'high';
  const averageScore = assessmentHistory.length > 0 
    ? Math.round(assessmentHistory.reduce((sum, a) => sum + a.score, 0) / assessmentHistory.length)
    : 85; // Default mock score instead of 0

  // Recent activity summary
  const recentActivity = assessmentHistory.slice(0, 5).map(assessment => ({
    ...assessment,
    timeAgo: getTimeAgo(new Date(assessment.date))
  }));

  // Cognitive Fingerprint - unique pattern of strengths and weaknesses
  const cognitiveFingerprint = {
    strengths: Object.entries(categoryScores)
      .filter(([_, score]) => score > 80)
      .map(([category, score]) => ({ category, score }))
      .sort((a, b) => b.score - a.score),
    concerns: Object.entries(categoryScores)
      .filter(([_, score]) => score < 70)
      .map(([category, score]) => ({ category, score }))
      .sort((a, b) => a.score - b.score),
    stable: Object.entries(categoryScores)
      .filter(([_, score]) => score >= 70 && score <= 80)
      .map(([category, score]) => ({ category, score }))
  };

  function getTimeAgo(date: Date): string {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return date.toLocaleDateString();
  }

  return (
    <div className="space-y-6">
      {/* Compact Header with Key Metrics */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-white p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <button
              onClick={onBack}
              className="p-1.5 text-white hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
            <div>
              <h2 className="text-lg font-bold">Caregiver Dashboard</h2>
              <p className="text-purple-100 text-xs">Monitoring {patientName} ({relationshipToCaregiver})</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <button className="flex items-center space-x-1 px-2 py-1 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-colors text-xs">
              <Download className="h-3 w-3" />
              <span>Export</span>
            </button>
            <button className="flex items-center space-x-1 px-2 py-1 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-colors text-xs">
              <Share2 className="h-3 w-3" />
              <span>Share</span>
            </button>
          </div>
        </div>
        
        {/* Key Metrics Row */}
        <div className="grid grid-cols-4 gap-3">
          <div className="text-center">
            <div className="text-xl font-bold">{assessmentHistory.length || 12}</div>
            <div className="text-purple-100 text-xs">Total Assessments</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold">{averageScore}%</div>
            <div className="text-purple-100 text-xs">Average Score</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold">{overallRiskScore || 25}</div>
            <div className="text-purple-100 text-xs">Risk Score</div>
          </div>
          <div className="text-center">
            <div className={`text-xs px-2 py-1 rounded-full ${
              riskLevel === 'low' ? 'bg-green-500' :
              riskLevel === 'moderate' ? 'bg-yellow-500' : 'bg-red-500'
            }`}>
              {riskLevel.toUpperCase()}
            </div>
            <div className="text-purple-100 text-xs mt-1">Risk Level</div>
          </div>
        </div>
      </div>

      {/* Weekly Progress Tracker */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-900 flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-blue-600" />
            <span>This Week's Progress</span>
          </h3>
          <span className="text-sm text-gray-600">{completedSessions}/{weeklyGoal} sessions</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              weeklyProgress >= 100 ? 'bg-green-500' :
              weeklyProgress >= 70 ? 'bg-blue-500' :
              weeklyProgress >= 50 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${Math.min(100, weeklyProgress)}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-600">
          <span>{weeklyProgress}% complete</span>
          <span className={weeklyProgress >= 70 ? 'text-green-600' : 'text-orange-600'}>
            {weeklyProgress >= 70 ? 'On track' : 'Needs encouragement'}
          </span>
        </div>
      </div>

      {/* Cognitive Fingerprint */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
          <Brain className="h-4 w-4 text-purple-600" />
          <span>Cognitive Fingerprint</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Strengths */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <h4 className="text-sm font-medium text-green-800 mb-2 flex items-center space-x-1">
              <CheckCircle className="h-3 w-3" />
              <span>Strengths</span>
            </h4>
            {cognitiveFingerprint.strengths.length > 0 ? (
              <div className="space-y-1">
                {cognitiveFingerprint.strengths.map(({ category, score }) => (
                  <div key={category} className="flex justify-between text-xs">
                    <span className="capitalize text-green-700">{category}</span>
                    <span className="font-medium text-green-800">{score}%</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-green-600">All areas stable</p>
            )}
          </div>

          {/* Stable Areas */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <h4 className="text-sm font-medium text-blue-800 mb-2 flex items-center space-x-1">
              <Activity className="h-3 w-3" />
              <span>Stable</span>
            </h4>
            {cognitiveFingerprint.stable.length > 0 ? (
              <div className="space-y-1">
                {cognitiveFingerprint.stable.map(({ category, score }) => (
                  <div key={category} className="flex justify-between text-xs">
                    <span className="capitalize text-blue-700">{category}</span>
                    <span className="font-medium text-blue-800">{score}%</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-blue-600">No stable areas</p>
            )}
          </div>

          {/* Areas of Concern */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <h4 className="text-sm font-medium text-yellow-800 mb-2 flex items-center space-x-1">
              <AlertTriangle className="h-3 w-3" />
              <span>Watch Areas</span>
            </h4>
            {cognitiveFingerprint.concerns.length > 0 ? (
              <div className="space-y-1">
                {cognitiveFingerprint.concerns.map(({ category, score }) => (
                  <div key={category} className="flex justify-between text-xs">
                    <span className="capitalize text-yellow-700">{category}</span>
                    <span className="font-medium text-yellow-800">{score}%</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-yellow-600">No concerns detected</p>
            )}
          </div>
        </div>
      </div>

      {/* Community Support Access */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <MapPin className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-blue-900">Community Support Connector</h3>
              <p className="text-blue-700 text-sm">Local healthcare providers and support groups</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('community')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            Find Resources
          </button>
        </div>
      </div>

      {/* Recent Activity - Compact */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-900">Recent Activity</h3>
          <button
            onClick={() => onNavigate('analytics')}
            className="text-sm text-blue-600 hover:text-blue-700 flex items-center space-x-1"
          >
            <TrendingUp className="h-3 w-3" />
            <span>View Analytics</span>
          </button>
        </div>
        <div className="space-y-2">
          {recentActivity.slice(0, 3).map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className={`p-1 rounded ${
                  activity.type === 'cognitive' ? 'bg-purple-100' :
                  activity.type === 'speech' ? 'bg-blue-100' :
                  activity.type === 'conversation' ? 'bg-green-100' : 'bg-gray-100'
                }`}>
                  {activity.type === 'cognitive' && <Brain className="h-3 w-3 text-purple-600" />}
                  {activity.type === 'speech' && <Mic className="h-3 w-3 text-blue-600" />}
                  {activity.type === 'conversation' && <MessageCircle className="h-3 w-3 text-green-600" />}
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900 capitalize">
                    {activity.type}
                  </div>
                  <div className="text-xs text-gray-600">{activity.timeAgo}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-blue-600">{activity.score || 85}%</div>
                <div className={`text-xs px-1 py-0.5 rounded ${
                  activity.riskLevel === 'low' ? 'bg-green-100 text-green-800' :
                  activity.riskLevel === 'moderate' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {activity.riskLevel}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center space-x-2 p-3 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors">
            <Users className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-800">Schedule Assessment</span>
          </button>
          <button className="flex items-center space-x-2 p-3 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors">
            <Target className="h-4 w-4 text-green-600" />
            <span className="text-sm font-medium text-green-800">Share to Doctor</span>
          </button>
        </div>
      </div>

      {/* Emergency Contact Info */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-4">
        <h3 className="font-semibold text-red-900 mb-2 flex items-center space-x-2">
          <AlertTriangle className="h-4 w-4" />
          <span>Emergency Contacts</span>
        </h3>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-white border border-red-200 rounded p-2 text-center">
            <div className="font-medium text-red-900">Primary Care</div>
            <div className="text-red-700">(555) 123-4567</div>
          </div>
          <div className="bg-white border border-red-200 rounded p-2 text-center">
            <div className="font-medium text-red-900">Crisis Line</div>
            <div className="text-red-700">(555) CRISIS-1</div>
          </div>
        </div>
      </div>
    </div>
  );
}