import Phaser from 'phaser';
import { gameEvents } from './EventBus';
import { TestScene } from '../scenes/TestScene';
import { AUTO, type Types, Scale } from 'phaser';

class GameManager {
  private isInitialized = false;
  game: Phaser.Game | null = null;

  init() {
    if (this.isInitialized) return;

    const config: Types.Core.GameConfig = {
      type: AUTO,
      width: window.innerWidth,
      height: window.innerHeight,
      parent: 'game-container',
      backgroundColor: '#028af8',
      scene: [
        TestScene
      ],
      scale: {
        mode: Scale.RESIZE,
        autoCenter: Scale.CENTER_BOTH,
        width: '100%',
        height: '100%'
      }
    };

    this.game = new Phaser.Game(config);
    this.isInitialized = true;

    // Глобальный доступ к игровым событиям
    (window as any).gameEvents = gameEvents;
  }

  // Методы для управления игрой из React
  pauseGame() {
    if (this.game) {
      this.game.scene.pause('MainScene');
      gameEvents.emit('gamePaused');
    }
  }

  resumeGame() {
    if (this.game) {
      this.game.scene.resume('MainScene');
      gameEvents.emit('gameResumed');
    }
  }

  destroy() {
    if (this.game) {
      this.game.destroy(true);
      this.game = null;
      this.isInitialized = false;
    }
  }
}

export const gameManager = new GameManager();