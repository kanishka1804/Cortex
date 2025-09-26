import React from 'react';
import { Brain, User, Settings, Globe, Users, ChevronDown } from 'lucide-react';

interface HeaderProps {
  isCaregiverMode?: boolean;
  onToggleCaregiverMode?: () => void;
  onLanguageChange?: (lang: string) => void;
}

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' }
];

export default function Header({ isCaregiverMode, onToggleCaregiverMode, onLanguageChange }: HeaderProps) {
  const [selectedLanguage, setSelectedLanguage] = React.useState(languages[0]);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = React.useState(false);

  const handleLanguageSelect = (language: typeof languages[0]) => {
    setSelectedLanguage(language);
    setIsLanguageDropdownOpen(false);
    onLanguageChange?.(language.code);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-blue-600 to-teal-600 p-2 rounded-lg">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                Cortex AI
              </h1>
              <p className="text-xs text-gray-500">AI Dementia Screening Platform</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Global Language Support Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <Globe className="h-4 w-4 text-gray-600" />
                <span className="text-sm">{selectedLanguage.flag}</span>
                <span className="text-sm text-gray-700">{selectedLanguage.name}</span>
                <ChevronDown className={`h-4 w-4 text-gray-600 transition-transform ${
                  isLanguageDropdownOpen ? 'rotate-180' : ''
                }`} />
              </button>
              
              {isLanguageDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="py-1 max-h-64 overflow-y-auto">
                    {languages.map((language) => (
                      <button
                        key={language.code}
                        onClick={() => handleLanguageSelect(language)}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center space-x-3 ${
                          selectedLanguage.code === language.code ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                        }`}
                      >
                        <span className="text-lg">{language.flag}</span>
                        <span>{language.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Close dropdown when clicking outside */}
            {isLanguageDropdownOpen && (
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setIsLanguageDropdownOpen(false)}
              />
            )}
            
            <button
              onClick={onToggleCaregiverMode}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                isCaregiverMode 
                  ? 'bg-purple-100 text-purple-700 hover:bg-purple-200' 
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Users className="h-4 w-4" />
              <span className="text-sm font-medium">
                {isCaregiverMode ? 'Caregiver View' : 'Switch to Caregiver'}
              </span>
            </button>
            
            <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}