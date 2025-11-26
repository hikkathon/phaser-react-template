import { useEffect, useRef } from 'react';
import './App.css'
import GameUI from './components/GameUI';
import { gameManager } from './game/core/GameManager';

function App() {
    const gameContainerRef = useRef<any>(null);

    useEffect(() => {
    if (gameContainerRef.current) {
      gameManager.init();
    }

    gameContainerRef.current = gameManager.game;
      
    const handleResize = () => {
      if (gameContainerRef.current) {
        gameContainerRef.current.scale.resize(window.innerWidth, window.innerHeight);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (gameContainerRef.current) {
        gameContainerRef.current.destroy(true);
      }
    }
  }, [])

  return (
    <div ref={gameContainerRef} id='game-container'>
      <GameUI />
    </div>
  )
}

export default App