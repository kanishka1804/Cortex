import React from 'react';
import { ArrowLeft, Target, Brain, Mic, MessageCircle, TrendingUp, Calendar, Lightbulb, MapPin, Users } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface PersonalizedBrainHubProps {
  onBack: () => void;
  onStartAssessment: (taskId: string) => void;
}

export default function PersonalizedBrainHub({ onBack, onStartAssessment }: PersonalizedBrainHubProps) {
  const { state } = useAppContext();
  const { categoryScores, assessmentHistory, overallRiskScore } = state;

  // Generate personalized recommendations based on scores
  const generateRecommendations = () => {
    const recommendations = [];

    if (categoryScores.speech < 70) {
      recommendations.push({
        type: 'speech',
        title: 'Focus on Verbal Fluency',
        description: 'Our analysis suggests focusing on verbal fluency exercises.',
        action: 'Practice reading aloud for 10 minutes daily',
        priority: 'high',
        icon: Mic,
        color: 'from-blue-500 to-blue-600',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200'
      });
    }

    if (categoryScores.memory < 70) {
      recommendations.push({
        type: 'memory',
        title: 'Memory Enhancement',
        description: 'Memory scores indicate room for improvement.',
        action: 'Play the Memory Palace game twice today',
        priority: 'high',
        icon: Brain,
        color: 'from-purple-500 to-purple-600',
        bgColor: 'bg-purple-50',
        borderColor: 'border-purple-200'
      });
    }

    if (categoryScores.attention < 70) {
      recommendations.push({
        type: 'attention',
        title: 'Attention Training',
        description: 'Focus and attention skills need strengthening.',
        action: 'Complete Pattern Detective game daily',
        priority: 'medium',
        icon: Target,
        color: 'from-green-500 to-green-600',
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200'
      });
    }

    if (categoryScores.language < 70) {
      recommendations.push({
        type: 'language',
        title: 'Language Skills',
        description: 'Language processing could benefit from practice.',
        action: 'Try Word Storm Challenge 3 times this week',
        priority: 'medium',
        icon: MessageCircle,
        color: 'from-orange-500 to-orange-600',
        bgColor: 'bg-orange-50',
        borderColor: 'border-orange-200'
      });
    }

    // Add general recommendations
    if (recommendations.length === 0) {
      recommendations.push({
        type: 'general',
        title: 'Maintain Excellence',
        description: 'Your cognitive performance is excellent!',
        action: 'Continue regular assessments to maintain cognitive health',
        priority: 'low',
        icon: TrendingUp,
        color: 'from-green-500 to-green-600',
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200'
      });
    }

    return recommendations;
  };

  const recommendations = generateRecommendations();
  const riskLevel = overallRiskScore < 30 ? 'low' : overallRiskScore < 60 ? 'moderate' : 'high';

  // Generate weekly insights based on recent activity
  const generateWeeklyInsights = () => {
    const insights = [];
    const recentAssessments = assessmentHistory.filter(a => 
      new Date(a.date) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    );

    // Speech improvement insights
    const speechAssessments = recentAssessments.filter(a => a.type === 'speech');
    if (speechAssessments.length > 0) {
      const avgSpeechScore = speechAssessments.reduce((sum, a) => sum + a.score, 0) / speechAssessments.length;
      if (avgSpeechScore > 80) {
        insights.push({
          type: 'positive',
          message: "We've noticed a slight improvement in verbal fluency this week. Keep up the great work!",
          icon: '🎯'
        });
      } else {
        insights.push({
          type: 'encouragement',
          message: "The latest Speech Assessment showed a highly consistent speech rhythm, which is a positive sign.",
          icon: '🎤'
        });
      }
    }

    // Consistency insights
    if (recentAssessments.length < 3) {
      insights.push({
        type: 'reminder',
        message: "Consistency is key. Let's try to complete one cognitive game tomorrow.",
        icon: '📅'
      });
    } else {
      insights.push({
        type: 'positive',
        message: "Excellent consistency this week! You've completed multiple assessments.",
        icon: '🔥'
      });
    }

    // Cognitive performance insights
    const cognitiveAssessments = recentAssessments.filter(a => a.type === 'cognitive');
    if (cognitiveAssessments.length > 0) {
      const avgCognitiveScore = cognitiveAssessments.reduce((sum, a) => sum + a.score, 0) / cognitiveAssessments.length;
      if (avgCognitiveScore > categoryScores.memory) {
        insights.push({
          type: 'positive',
          message: "Your cognitive game performance is showing steady improvement compared to baseline!",
          icon: '🧠'
        });
      }
    }

    // Memory insights
    if (categoryScores.memory > 85) {
      insights.push({
        type: 'positive',
        message: "Your memory performance remains strong. This is an excellent foundation for cognitive health.",
        icon: '💪'
      });
    }

    return insights.slice(0, 4); // Limit to 4 insights
  };

  const weeklyInsights = generateWeeklyInsights();

  // Weekly goals based on current performance
  const weeklyGoals = [
    {
      title: 'Complete 3 Cognitive Games',
      progress: Math.min(100, (assessmentHistory.filter(a => 
        new Date(a.date) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      ).length / 3) * 100),
      target: 3,
      current: assessmentHistory.filter(a => 
        new Date(a.date) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      ).length
    },
    {
      title: 'Daily Speech Practice',
      progress: 71, // Mock progress
      target: 7,
      current: 5
    },
    {
      title: 'Memory Exercises',
      progress: 85,
      target: 5,
      current: 4
    }
  ];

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
          <h2 className="text-3xl font-bold text-gray-900">Personalized Brain Hub</h2>
          <p className="text-gray-600">Your customized cognitive health action plan</p>
        </div>
      </div>

      {/* Risk Assessment Summary */}
      <div className={`rounded-xl p-6 ${
        riskLevel === 'low' ? 'bg-green-50 border border-green-200' :
        riskLevel === 'moderate' ? 'bg-yellow-50 border border-yellow-200' :
        'bg-red-50 border border-red-200'
      }`}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className={`text-xl font-bold ${
              riskLevel === 'low' ? 'text-green-800' :
              riskLevel === 'moderate' ? 'text-yellow-800' :
              'text-red-800'
            }`}>
              Current Risk Level: {riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)}
            </h3>
            <p className={`${
              riskLevel === 'low' ? 'text-green-700' :
              riskLevel === 'moderate' ? 'text-yellow-700' :
              'text-red-700'
            }`}>
              {riskLevel === 'low' && 'Your cognitive health is in good shape. Keep up the great work!'}
              {riskLevel === 'moderate' && 'Some areas need attention. Follow the recommendations below.'}
              {riskLevel === 'high' && 'Consider consulting with a healthcare professional and follow the action plan.'}
            </p>
          </div>
          <div className={`text-4xl font-bold ${
            riskLevel === 'low' ? 'text-green-600' :
            riskLevel === 'moderate' ? 'text-yellow-600' :
            'text-red-600'
          }`}>
            {overallRiskScore}
          </div>
        </div>
      </div>

      {/* Personalized Recommendations */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
          <Lightbulb className="h-5 w-5 text-blue-600" />
          <span>Personalized Recommendations</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recommendations.map((rec, index) => {
            const Icon = rec.icon;
            return (
              <div
                key={index}
                className={`${rec.bgColor} ${rec.borderColor} border rounded-xl p-6`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${rec.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    rec.priority === 'high' ? 'bg-red-100 text-red-800' :
                    rec.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {rec.priority} priority
                  </span>
                </div>
                
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{rec.title}</h4>
                <p className="text-gray-600 mb-4">{rec.description}</p>
                <p className="text-sm font-medium text-gray-800 mb-4">
                  Recommended Action: {rec.action}
                </p>
                
                {rec.type !== 'general' && (
                  <button
                    onClick={() => {
                      if (rec.type === 'memory') onStartAssessment('word-recall');
                      if (rec.type === 'attention') onStartAssessment('pattern-recognition');
                      if (rec.type === 'language') onStartAssessment('verbal-fluency');
                    }}
                    className={`w-full bg-gradient-to-r ${rec.color} text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all duration-200`}
                  >
                    Start Exercise
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Weekly Goals */}
      <div>
        {/* Weekly Insights Section */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
            <Lightbulb className="h-5 w-5 text-yellow-600" />
            <span>Weekly Insights</span>
          </h3>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {weeklyInsights.map((insight, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${
                    insight.type === 'positive' ? 'bg-green-50 border-green-200' :
                    insight.type === 'encouragement' ? 'bg-blue-50 border-blue-200' :
                    'bg-yellow-50 border-yellow-200'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <span className="text-2xl">{insight.icon}</span>
                    <p className={`text-sm font-medium ${
                      insight.type === 'positive' ? 'text-green-800' :
                      insight.type === 'encouragement' ? 'text-blue-800' :
                      'text-yellow-800'
                    }`}>
                      {insight.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
          <Calendar className="h-5 w-5 text-purple-600" />
          <span>This Week's Goals</span>
        </h3>
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="space-y-6">
            {weeklyGoals.map((goal, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-medium text-gray-900">{goal.title}</h4>
                  <span className="text-sm text-gray-600">{goal.current}/{goal.target}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
                <div className="text-xs text-gray-500 mt-1">{Math.round(goal.progress)}% complete</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Community Support Section - High Risk Only */}
      {riskLevel === 'high' && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-red-900 mb-4 flex items-center space-x-2">
            <MapPin className="h-5 w-5" />
            <span>Community Support Resources</span>
          </h3>
          <p className="text-red-800 mb-4">
            Based on your risk assessment, we recommend connecting with local support resources.
          </p>
          
          {/* Mock Community Support Map */}
          <div className="bg-white border border-red-200 rounded-lg p-4 mb-4">
            <div className="relative h-48 bg-gray-100 rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-red-500 mx-auto mb-2" />
                  <p className="text-gray-600 font-medium">Interactive Support Map</p>
                  <p className="text-sm text-gray-500">Find local resources near you</p>
                </div>
              </div>
              
              {/* Mock pins */}
              <div className="absolute top-4 left-8 bg-blue-500 text-white text-xs px-2 py-1 rounded">
                Neurologist
              </div>
              <div className="absolute top-12 right-12 bg-green-500 text-white text-xs px-2 py-1 rounded">
                Support Group
              </div>
              <div className="absolute bottom-8 left-16 bg-purple-500 text-white text-xs px-2 py-1 rounded">
                Community Center
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="text-center p-3 bg-white border border-red-200 rounded-lg">
              <div className="text-blue-600 font-semibold">3 Neurologists</div>
              <div className="text-sm text-gray-600">Within 5 miles</div>
            </div>
            <div className="text-center p-3 bg-white border border-red-200 rounded-lg">
              <div className="text-green-600 font-semibold">5 Support Groups</div>
              <div className="text-sm text-gray-600">Active in your area</div>
            </div>
            <div className="text-center p-3 bg-white border border-red-200 rounded-lg">
              <div className="text-purple-600 font-semibold">8 Centers</div>
              <div className="text-sm text-gray-600">Community resources</div>
            </div>
          </div>
          
          <div className="flex space-x-4">
            <button className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors">
              Find Local Resources
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 border border-red-300 rounded-lg hover:bg-red-50 transition-colors">
              <Users className="h-4 w-4" />
              <span>Share with Caregiver</span>
            </button>
          </div>
        </div>
      )}

      {/* Progress Tracking */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Progress Tracking</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.entries(categoryScores).map(([category, score]) => (
            <div key={category} className="text-center">
              <div className={`text-2xl font-bold mb-2 ${
                score > 80 ? 'text-green-600' :
                score > 60 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {score}%
              </div>
              <div className="text-sm text-gray-600 capitalize">{category}</div>
              <div className="w-full bg-gray-200 rounded-full h-1 mt-2">
                <div
                  className={`h-1 rounded-full transition-all duration-300 ${
                    score > 80 ? 'bg-green-500' :
                    score > 60 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}