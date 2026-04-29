import { Direction, GameState } from '../types';
import { Game } from '../core/Game';

/**
 * 键盘处理器类
 * 
 * 职责：
 * - 监听键盘事件
 * - 将按键映射为游戏指令
 * - 提供游戏控制功能（开始、暂停、重置等）
 */
export class KeyboardHandler {
  private game: Game;
  private isEnabled: boolean;
  private boundKeyDown: (event: KeyboardEvent) => void;

  constructor(game: Game) {
    this.game = game;
    this.isEnabled = false;
    this.boundKeyDown = this.handleKeyDown.bind(this);
  }

  /**
   * 设置键盘监听
   */
  setup(): void {
    if (this.isEnabled) return;

    document.addEventListener('keydown', this.boundKeyDown);
    this.isEnabled = true;
  }

  /**
   * 移除键盘监听
   */
  teardown(): void {
    if (!this.isEnabled) return;

    document.removeEventListener('keydown', this.boundKeyDown);
    this.isEnabled = false;
  }

  /**
   * 键盘事件处理器
   */
  private handleKeyDown(event: KeyboardEvent): void {
    const state = this.game.getState();

    // 方向键控制 - 只在游戏运行中有效
    if (state === GameState.RUNNING) {
      switch (event.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          event.preventDefault();
          this.game.getSnake().setDirection(Direction.UP);
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          event.preventDefault();
          this.game.getSnake().setDirection(Direction.DOWN);
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          event.preventDefault();
          this.game.getSnake().setDirection(Direction.LEFT);
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          event.preventDefault();
          this.game.getSnake().setDirection(Direction.RIGHT);
          break;
      }
    }

    // 功能键控制 - 在所有状态下都有效
    switch (event.key) {
      case ' ':
      case 'Spacebar': // 兼容旧浏览器
        event.preventDefault();
        this.handleSpaceKey();
        break;
      case 'r':
      case 'R':
        event.preventDefault();
        this.handleResetKey();
        break;
      case 'p':
      case 'P':
        event.preventDefault();
        this.handlePauseKey();
        break;
    }
  }

  /**
   * 处理空格键（开始/暂停/恢复）
   */
  private handleSpaceKey(): void {
    const state = this.game.getState();

    switch (state) {
      case GameState.IDLE:
      case GameState.GAME_OVER:
        this.game.reset();
        this.game.start();
        break;
      case GameState.RUNNING:
        this.game.pause();
        break;
      case GameState.PAUSED:
        this.game.resume();
        break;
    }
  }

  /**
   * 处理 R 键（重置游戏）
   */
  private handleResetKey(): void {
    const state = this.game.getState();

    // 在任何状态下都可以重置
    if (state === GameState.RUNNING) {
      this.game.stop();
    }
    this.game.reset();
    this.game.start();
  }

  /**
   * 处理 P 键（暂停切换）
   */
  private handlePauseKey(): void {
    const state = this.game.getState();

    if (state === GameState.RUNNING) {
      this.game.pause();
    } else if (state === GameState.PAUSED) {
      this.game.resume();
    }
  }

  /**
   * 检查处理器是否已启用
   */
  isActive(): boolean {
    return this.isEnabled;
  }
}

/**
 * 键盘控制说明
 */
export const KEYBOARD_HELP_TEXT = `
Keyboard Controls:
------------------
Arrow Keys / WASD : Control snake direction
SPACE             : Start / Pause / Resume
R                 : Restart game
P                 : Pause toggle
`;
