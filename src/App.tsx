import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import CognitiveGameRoom from './components/CognitiveGameRoom';
import SpeechAssessment from './components/SpeechAssessment';
import ConversationalCheckIn from './components/ConversationalCheckIn';
import PersonalizedBrainHub from './components/PersonalizedBrainHub';
import CommunitySupport from './components/CommunitySupport';
import CaregiverDashboard from './components/CaregiverDashboard';
import AssessmentFlow from './components/AssessmentFlow';
import AnalyticsDashboard from './components/AnalyticsDashboard';

type ViewType = 'dashboard' | 'gameroom' | 'speech' | 'conversation' | 'brainhub' | 'community' | 'caregiver' | 'assessment' | 'analytics';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [selectedTaskId, setSelectedTaskId] = useState<string>('');
  const [isCaregiverMode, setIsCaregiverMode] = useState(false);
  
  const handleStartAssessment = (taskId: string) => {
    setSelectedTaskId(taskId);
    setCurrentView('assessment');
  };
  
  const handleAssessmentComplete = () => {
    setCurrentView('dashboard');
  };
  
  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
  };
  
  const handleBackToGameRoom = () => {
    setCurrentView('gameroom');
  };
  
  const renderCurrentView = () => {
    if (isCaregiverMode) {
      return (
        <CaregiverDashboard
          onBack={() => setIsCaregiverMode(false)}
          onNavigate={setCurrentView}
        />
      );
    }

    switch (currentView) {
      case 'gameroom':
        return (
          <CognitiveGameRoom
            onStartAssessment={handleStartAssessment}
            onBack={handleBackToDashboard}
          />
        );
      case 'speech':
        return (
          <SpeechAssessment
            onBack={handleBackToDashboard}
          />
        );
      case 'conversation':
        return (
          <ConversationalCheckIn
            onBack={handleBackToDashboard}
          />
        );
      case 'brainhub':
        return (
          <PersonalizedBrainHub
            onBack={handleBackToDashboard}
            onStartAssessment={handleStartAssessment}
          />
        );
      case 'community':
        return (
          <CommunitySupport
            onBack={handleBackToDashboard}
          />
        );
      case 'analytics':
        return (
          <AnalyticsDashboard
            onBack={handleBackToDashboard}
          />
        );
      case 'assessment':
        return (
          <AssessmentFlow
            taskId={selectedTaskId}
            onComplete={handleAssessmentComplete}
            onBack={selectedTaskId && ['word-recall', 'pattern-recognition', 'verbal-fluency', 'matching-cards', 'colour-clash', 'trail-making'].includes(selectedTaskId) ? handleBackToGameRoom : handleBackToDashboard}
          />
        );
      default:
        return (
          <Dashboard
            onNavigate={setCurrentView}
            onToggleCaregiverMode={() => setIsCaregiverMode(true)}
          />
        );
    }
  };
  
  // Scroll to top when view changes
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);
  
  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50">
        <Header 
          isCaregiverMode={isCaregiverMode}
          onToggleCaregiverMode={() => setIsCaregiverMode(!isCaregiverMode)}
        />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderCurrentView()}
        </main>
        
        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-gray-600">
              <p className="mb-2">
                <strong>Cortex AI</strong> - AI-Powered Dementia Screening Platform
              </p>
              <p className="text-sm">
                Early detection and intervention • Not a replacement for professional medical diagnosis
              </p>
              <div className="flex justify-center space-x-6 mt-4 text-sm">
                <a href="#" className="hover:text-blue-600">Privacy Policy</a>
                <a href="#" className="hover:text-blue-600">Terms of Service</a>
                <a href="#" className="hover:text-blue-600">Clinical Guidelines</a>
                <a href="#" className="hover:text-blue-600">Support</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </AppProvider>
  );
}

export default App;