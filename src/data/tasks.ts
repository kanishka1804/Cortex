import { CognitiveTask } from '../types';

export const cognitiveTasks: CognitiveTask[] = [
  {
    id: 'word-recall',
    name: 'Word Memory Test',
    description: 'Remember and recall a list of words to test your memory',
    type: 'memory',
    difficulty: 'medium',
    estimatedTime: 5
  },
  {
    id: 'pattern-recognition',
    name: 'Pattern Recognition',
    description: 'Identify and complete visual patterns to test attention',
    type: 'attention',
    difficulty: 'medium',
    estimatedTime: 3
  },
  {
    id: 'verbal-fluency',
    name: 'Word Fluency Test',
    description: 'Generate words from specific categories to test language skills',
    type: 'language',
    difficulty: 'easy',
    estimatedTime: 4
  },
  {
    id: 'matching-cards',
    name: 'Card Memory Game',
    description: 'Find matching pairs of cards to test visual memory',
    type: 'memory',
    difficulty: 'medium',
    estimatedTime: 6
  },
  {
    id: 'colour-clash',
    name: 'Color-Word Test',
    description: 'Name colors while ignoring word meanings to test cognitive control',
    type: 'executive',
    difficulty: 'hard',
    estimatedTime: 5
  }
];

export const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' }
];