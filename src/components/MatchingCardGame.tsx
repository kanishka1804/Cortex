import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle, RotateCcw } from 'lucide-react';

interface Card {
  id: number;
  symbol: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface MatchingCardGameProps {
  onComplete: (score: number, maxScore: number, timeSpent: number, category: string) => void;
}

const cardSymbols = ['🌟', '🎈', '🎯', '🎨', '🎪', '🎭', '🎸', '🎲'];

export default function MatchingCardGame({ onComplete }: MatchingCardGameProps) {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [moves, setMoves] = useState(0);
  const [timeSpent, setTimeSpent] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameStarted && !gameCompleted) {
      timer = setInterval(() => {
        setTimeSpent(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [gameStarted, gameCompleted]);

  useEffect(() => {
    if (matchedPairs === 8) {
      setGameCompleted(true);
      const accuracy = Math.max(0.3, 1 - (moves - 8) * 0.05) || 0.75; // Minimum 30% accuracy
      const timeBonus = Math.max(0.8, 1 - (timeSpent - 60) * 0.01) || 0.9; // Time bonus
      const finalScore = Math.round(accuracy * timeBonus * 100) || 75;
      
      setTimeout(() => {
        onComplete(finalScore, 100, timeSpent, 'memory');
      }, 1500);
    }
  }, [matchedPairs, moves, timeSpent, onComplete]);

  const initializeGame = () => {
    const gameCards: Card[] = [];
    cardSymbols.forEach((symbol, index) => {
      // Add two cards for each symbol
      gameCards.push(
        { id: index * 2, symbol, isFlipped: false, isMatched: false },
        { id: index * 2 + 1, symbol, isFlipped: false, isMatched: false }
      );
    });
    
    // Shuffle cards
    const shuffledCards = gameCards.sort(() => Math.random() - 0.5);
    setCards(shuffledCards);
  };

  const handleCardClick = (cardId: number) => {
    if (!gameStarted) setGameStarted(true);
    
    if (flippedCards.length === 2) return;
    
    const card = cards.find(c => c.id === cardId);
    if (!card || card.isFlipped || card.isMatched) return;

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    setCards(prev => prev.map(c => 
      c.id === cardId ? { ...c, isFlipped: true } : c
    ));

    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1);
      
      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      if (firstCard?.symbol === secondCard?.symbol) {
        // Match found
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            (c.id === firstId || c.id === secondId) 
              ? { ...c, isMatched: true }
              : c
          ));
          setMatchedPairs(prev => prev + 1);
          setFlippedCards([]);
        }, 1000);
      } else {
        // No match - flip back
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            (c.id === firstId || c.id === secondId) 
              ? { ...c, isFlipped: false }
              : c
          ));
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const resetGame = () => {
    setGameStarted(false);
    setGameCompleted(false);
    setFlippedCards([]);
    setMatchedPairs(0);
    setMoves(0);
    setTimeSpent(0);
    initializeGame();
  };

  if (gameCompleted) {
    // Improved scoring: Perfect score for minimum moves (5), decreasing with more moves
    const minMoves = 8; // Minimum possible moves to complete
    const maxReasonableMoves = 20; // Maximum reasonable moves
    
    let accuracy;
    if (moves <= minMoves) {
      accuracy = 1.0; // Perfect score
    } else if (moves <= maxReasonableMoves) {
      // Linear decrease from 100% to 60%
      accuracy = 1.0 - ((moves - minMoves) / (maxReasonableMoves - minMoves)) * 0.4;
    } else {
      // Below 60% for excessive moves
      accuracy = Math.max(0.3, 0.6 - ((moves - maxReasonableMoves) * 0.05));
    }
    
    // Time bonus/penalty
    const optimalTime = 60; // 1 minute is optimal
    let timeMultiplier = 1.0;
    if (timeSpent < optimalTime) {
      timeMultiplier = 1.0 + (optimalTime - timeSpent) * 0.005; // Bonus for speed
    } else if (timeSpent > optimalTime * 2) {
      timeMultiplier = Math.max(0.8, 1.0 - (timeSpent - optimalTime * 2) * 0.01); // Penalty for slowness
    }
    
    const finalScore = Math.round(Math.min(100, accuracy * timeMultiplier * 100)) || 75;
    
    return (
      <div className="text-center py-8">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Assessment Completed!</h3>
        <div className="space-y-2 text-gray-600">
          <p>Pairs Found: {matchedPairs}/8</p>
          <p>Moves: {moves}</p>
          <p>Time: {Math.floor(timeSpent / 60)}m {timeSpent % 60}s</p>
          <p className="text-lg font-semibold text-blue-600">Score: {finalScore}%</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-600">
          Pairs: {matchedPairs}/8 | Moves: {moves}
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Clock className="h-4 w-4" />
            <span>{Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, '0')}</span>
          </div>
          <button
            onClick={resetGame}
            className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Find all matching pairs by clicking on the cards
        </h3>
        
        <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
          {cards.map((card) => (
            <button
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              disabled={card.isMatched || flippedCards.length === 2}
              className={`
                aspect-square rounded-lg border-2 text-2xl font-bold transition-all duration-300 transform hover:scale-105
                ${card.isFlipped || card.isMatched
                  ? card.isMatched 
                    ? 'bg-green-100 border-green-300 text-green-700'
                    : 'bg-blue-100 border-blue-300 text-blue-700'
                  : 'bg-white border-gray-300 hover:border-blue-300 hover:bg-blue-50'
                }
                ${flippedCards.length === 2 ? 'cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              {card.isFlipped || card.isMatched ? card.symbol : '?'}
            </button>
          ))}
        </div>
        
        <p className="text-sm text-gray-600 text-center mt-4">
          Click on cards to reveal them. Find matching pairs to score points!
        </p>
      </div>
    </div>
  );
}