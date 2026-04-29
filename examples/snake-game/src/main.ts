import { Game } from './core/Game';
import { CanvasRenderer } from './renderer/CanvasRenderer';
import { KeyboardHandler, KEYBOARD_HELP_TEXT } from './input/KeyboardHandler';
import { GameEvent, GameState } from './types';
import './styles.css';

/**
 * 贪吃蛇游戏主入口
 * 
 * 初始化流程：
 * 1. 获取 Canvas 元素
 * 2. 创建游戏实例
 * 3. 创建渲染器
 * 4. 设置键盘控制
 * 5. 绑定游戏事件
 * 6. 启动渲染循环
 */
function initGame(): void {
  // 获取 DOM 元素
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  const scoreElement = document.getElementById('score-display') as HTMLElement;
  const startButton = document.getElementById('start-btn') as HTMLButtonElement;
  const pauseButton = document.getElementById('pause-btn') as HTMLButtonElement;
  const resetButton = document.getElementById('reset-btn') as HTMLButtonElement;

  if (!canvas) {
    throw new Error('Canvas element not found');
  }

  // 创建游戏实例
  const game = new Game(canvas, {
    gridWidth: 25,
    gridHeight: 25,
    cellSize: 20,
    initialSpeed: 150,
    speedIncrement: 5,
    minSpeed: 50
  });

  // 创建渲染器
  const renderer = new CanvasRenderer(
    canvas,
    game.getGrid(),
    {
      backgroundColor: '#1a1a2e',
      snakeHeadColor: '#4ecca3',
      snakeBodyColor: '#45b08c',
      foodColor: '#ff6b6b',
      showGridLines: false
    }
  );

  // 设置键盘控制
  const keyboardHandler = new KeyboardHandler(game);
  keyboardHandler.setup();

  // 绑定按钮事件
  if (startButton) {
    startButton.addEventListener('click', () => {
      if (game.getState() === GameState.IDLE || game.getState() === GameState.GAME_OVER) {
        game.reset();
        game.start();
      } else if (game.getState() === GameState.PAUSED) {
        game.resume();
      }
    });
  }

  if (pauseButton) {
    pauseButton.addEventListener('click', () => {
      if (game.getState() === GameState.RUNNING) {
        game.pause();
      } else if (game.getState() === GameState.PAUSED) {
        game.resume();
      }
    });
  }

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      if (game.getState() === GameState.RUNNING) {
        game.stop();
      }
      game.reset();
      game.start();
    });
  }

  // 订阅游戏事件
  game.on(GameEvent.STATE_CHANGED, (event, state) => {
    console.log(`Game state changed to: ${state}`);
    updateUI(state as GameState);
  });

  game.on(GameEvent.SCORE_CHANGED, (event, score) => {
    if (scoreElement) {
      scoreElement.textContent = `Score: ${score}`;
    }
  });

  game.on(GameEvent.GAME_OVER, (event, data) => {
    console.log('Game Over!', data);
    updateUI(GameState.GAME_OVER);
  });

  game.on(GameEvent.FOOD_EATEN, (event, data) => {
    console.log('Food eaten!', data);
  });

  // 更新 UI 按钮状态
  function updateUI(state: GameState): void {
    if (startButton) {
      startButton.disabled = state === GameState.RUNNING;
      startButton.textContent = state === GameState.PAUSED ? 'Resume' : 'Start';
    }
    if (pauseButton) {
      pauseButton.disabled = state !== GameState.RUNNING && state !== GameState.PAUSED;
      pauseButton.textContent = state === GameState.PAUSED ? 'Resume' : 'Pause';
    }
  }

  // 渲染循环
  function renderLoop(): void {
    renderer.update(
      game.getSnake(),
      game.getFood(),
      game.getState(),
      game.getScore()
    );
    renderer.render();
    requestAnimationFrame(renderLoop);
  }

  // 启动渲染循环
  renderLoop();

  // 初始 UI 更新
  updateUI(game.getState());

  // 控制台输出帮助信息
  console.log(KEYBOARD_HELP_TEXT);
  console.log('Game initialized. Press SPACE to start!');

  // 页面卸载时清理资源
  window.addEventListener('beforeunload', () => {
    game.destroy();
    keyboardHandler.teardown();
  });
}

// 当 DOM 加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', () => {
  try {
    initGame();
  } catch (error) {
    console.error('Failed to initialize game:', error);
    const gameContainer = document.getElementById('game-container');
    if (gameContainer) {
      gameContainer.innerHTML = `
        <div style="color: red; padding: 20px;">
          <h2>Error initializing game</h2>
          <p>${error instanceof Error ? error.message : String(error)}</p>
        </div>
      `;
    }
  }
});
