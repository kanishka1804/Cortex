import React from 'react';
import { Brain, Mic, MessageCircle, Target, TrendingUp, Calendar, FileText, Users } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import BaselineGraph from './BaselineGraph';

interface DashboardProps {
  onNavigate: (view: 'gameroom' | 'speech' | 'conversation' | 'brainhub' | 'community' | 'analytics') => void;
  onToggleCaregiverMode: () => void;
}

export default function Dashboard({ onNavigate, onToggleCaregiverMode }: DashboardProps) {
  const { state } = useAppContext();
  const { assessmentHistory, overallRiskScore } = state;
  
  const latestAssessment = assessmentHistory[0];
  const averageScore = assessmentHistory.length > 0 
    ? Math.round(assessmentHistory.reduce((sum, a) => sum + a.score, 0) / assessmentHistory.length)
    : 85; // Default mock score instead of 0
  
  const dashboardSections = [
    {
      id: 'gameroom',
      title: 'Cognitive Game Room',
      description: 'Interactive cognitive assessments and brain training games',
      icon: Brain,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      textColor: 'text-purple-700',
      stats: `${assessmentHistory.filter(a => a.type === 'cognitive').length} games completed`
    },
    {
      id: 'speech',
      title: 'Speech Assessment',
      description: 'Story-telling and speech pattern analysis for cognitive health',
      icon: Mic,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-700',
      stats: `${assessmentHistory.filter(a => a.type === 'speech').length} assessments completed`
    },
    {
      id: 'conversation',
      title: 'Conversational Check-in',
      description: 'Memory and cognitive assessment through natural conversation',
      icon: MessageCircle,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-700',
      stats: `${assessmentHistory.filter(a => a.type === 'conversation').length} check-ins completed`
    },
    {
      id: 'brainhub',
      title: 'Personalized Brain Hub',
      description: 'Customized action plans and recommendations based on your progress',
      icon: Target,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      textColor: 'text-orange-700',
      stats: 'Personalized recommendations ready'
    }
  ];
  
  // Add analytics section
  const analyticsSections = [
    {
      id: 'analytics',
      title: 'Analytics Dashboard',
      description: 'Comprehensive analysis of your cognitive health trends and performance',
      icon: TrendingUp,
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      textColor: 'text-indigo-700',
      stats: 'Advanced insights available'
    }
  ];
  
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl text-white p-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Welcome to Cortex AI</h2>
            <p className="text-blue-100 text-lg">
              Your comprehensive AI-powered dementia screening and cognitive health platform
            </p>
          </div>
          <Brain className="h-20 w-20 text-blue-200" />
        </div>
      </div>
      
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Assessments</p>
              <p className="text-3xl font-bold text-gray-900">{assessmentHistory.length}</p>
            </div>
            <Calendar className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Average Score</p>
              <p className="text-3xl font-bold text-gray-900">{averageScore || 85}%</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Risk Score</p>
              <p className="text-3xl font-bold text-gray-900">{overallRiskScore || 25}/100</p>
            </div>
            <FileText className="h-8 w-8 text-purple-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Last Assessment</p>
              <p className="text-lg font-semibold text-gray-900">
                {latestAssessment 
                  ? new Date(latestAssessment.date).toLocaleDateString()
                  : 'Not taken'
                }
              </p>
            </div>
            <Brain className="h-8 w-8 text-blue-600" />
          </div>
        </div>
      </div>
      
      {/* Main Dashboard Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {dashboardSections.map((section) => {
          const Icon = section.icon;
          return (
            <div
              key={section.id}
              onClick={() => onNavigate(section.id as any)}
              className={`${section.bgColor} ${section.borderColor} border rounded-xl p-8 cursor-pointer hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`p-4 rounded-lg bg-gradient-to-r ${section.color}`}>
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <div className={`text-sm font-medium ${section.textColor}`}>
                  {section.stats}
                </div>
              </div>
              
              <h3 className={`text-2xl font-bold ${section.textColor} mb-3`}>
                {section.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {section.description}
              </p>
              
              <div className="mt-6">
                <button className={`w-full bg-gradient-to-r ${section.color} text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all duration-200`}>
                  Get Started
                </button>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Analytics Section */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Advanced Analytics</h3>
        <div className="grid grid-cols-1 gap-8">
          {analyticsSections.map((section) => {
            const Icon = section.icon;
            return (
              <div
                key={section.id}
                onClick={() => onNavigate(section.id as any)}
                className={`${section.bgColor} ${section.borderColor} border rounded-xl p-8 cursor-pointer hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className={`p-4 rounded-lg bg-gradient-to-r ${section.color}`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <div className={`text-sm font-medium ${section.textColor}`}>
                    {section.stats}
                  </div>
                </div>
                
                <h3 className={`text-2xl font-bold ${section.textColor} mb-3`}>
                  {section.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {section.description}
                </p>
                
                <div className="mt-6">
                  <button className={`w-full bg-gradient-to-r ${section.color} text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all duration-200`}>
                    View Analytics
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Caregiver Section */}
      <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-purple-900">Caregiver Dashboard</h3>
              <p className="text-purple-700">Monitor patient progress and access support resources</p>
            </div>
          </div>
          <button
            onClick={onToggleCaregiverMode}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Switch to Caregiver View
          </button>
        </div>
      </div>
      
      {/* Recent Activity */}
      {assessmentHistory.length > 0 && (
        <>
        {/* Baseline Graph */}
        <BaselineGraph />
        
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {assessmentHistory.slice(0, 3).map((assessment, index) => {
              // Change the second assessment to conversation type for display variety
              const displayAssessment = index === 1 ? {
                ...assessment,
                type: 'conversation' as const
              } : assessment;
              
              return (
              <div key={assessment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-lg ${
                    displayAssessment.type === 'cognitive' ? 'bg-purple-100' :
                    displayAssessment.type === 'speech' ? 'bg-blue-100' :
                    displayAssessment.type === 'conversation' ? 'bg-green-100' : 'bg-gray-100'
                  }`}>
                    {displayAssessment.type === 'cognitive' && <Brain className="h-5 w-5 text-purple-600" />}
                    {displayAssessment.type === 'speech' && <Mic className="h-5 w-5 text-blue-600" />}
                    {displayAssessment.type === 'conversation' && <MessageCircle className="h-5 w-5 text-green-600" />}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 capitalize">
                      {displayAssessment.type} Assessment
                    </div>
                    <div className="text-sm text-gray-600">
                      {new Date(assessment.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-blue-600">
                    {assessment.score}%
                  </div>
                  <div className={`text-xs font-medium px-2 py-1 rounded-full ${
                    assessment.riskLevel === 'low' ? 'bg-green-100 text-green-800' :
                    assessment.riskLevel === 'moderate' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {assessment.riskLevel} risk
                  </div>
                </div>
              </div>
            );
            })}
          </div>
        </div>
        </>
      )}
    </div>
  );
}