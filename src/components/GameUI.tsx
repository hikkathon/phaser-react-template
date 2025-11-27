import React, { useState, useEffect } from 'react';
import { gameEvents } from '../game/core/EventBus';
import ScoreDisplay from './ScoreDisplay';
import { ArrowUpIcon } from 'lucide-react';
import { Badge } from './ui/badge';

interface GameState {
  score: number;
  isPaused: boolean;
  isGameOver: boolean;
}

const GameUI: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    isPaused: false,
    isGameOver: false
  });

  useEffect(() => {
    // Подписка на игровые события с правильным использованием
    const unsubscribeScore = gameEvents.on('scoreUpdate', (score: number) => {
      setGameState(prev => ({ ...prev, score }));
    });

    const unsubscribePaused = gameEvents.on('gamePaused', () => {
      setGameState(prev => ({ ...prev, isPaused: true }));
    });

    const unsubscribeResumed = gameEvents.on('gameResumed', () => {
      setGameState(prev => ({ ...prev, isPaused: false }));
    });

    const unsubscribeGameOver = gameEvents.on('gameOver', () => {
      setGameState(prev => ({ ...prev, isGameOver: true }));
    });

    return () => {
      // Отписка от событий через возвращенные функции
      unsubscribeScore();
      unsubscribePaused();
      unsubscribeResumed();
      unsubscribeGameOver();
    };
  }, []);

  return (
    <div className="game-ui">
      <div className='flex items-stretch gap-1 p-1'>
        <Badge className='cursor-pointer' onClick={() => {
          const sumScore = gameState.score + 1;
          gameEvents.emit('scoreUpdate', sumScore);
        }}>
          <ArrowUpIcon />
        </Badge>
        <ScoreDisplay score={gameState.score} />
      </div>
    </div>
  );
};

export default GameUI;