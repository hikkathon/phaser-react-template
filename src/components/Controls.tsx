import React from 'react';
import { gameManager } from '../game/core/GameManager';

interface ControlsProps {
  isPaused: boolean;
  isGameOver: boolean;
}

const Controls: React.FC<ControlsProps> = ({ isPaused, isGameOver }) => {
  const handlePauseResume = () => {
    if (isPaused) {
      gameManager.resumeGame();
    } else {
      gameManager.pauseGame();
    }
  };

  const handleRestart = () => {
    // Логика перезапуска игры
    window.location.reload();
  };

  return (
    <div className="controls">
      {!isGameOver && (
        <button onClick={handlePauseResume}>
          {isPaused ? 'Resume' : 'Pause'}
        </button>
      )}
      {isGameOver && (
        <button onClick={handleRestart}>
          Restart Game
        </button>
      )}
    </div>
  );
};

export default Controls;