import {
  Point,
  GameConfig,
  GameState,
  GameStats,
  GameEvent,
  DEFAULT_CONFIG
} from '../types';
import { Snake } from './Snake';
import { Food } from './Food';
import { Grid } from './Grid';

/**
 * 游戏事件回调类型
 */
type EventCallback = (event: GameEvent, data?: unknown) => void;

/**
 * 游戏主控制器类
 * 
 * 职责：
 * - 管理游戏状态机（IDLE -> RUNNING -> GAME_OVER）
 * - 协调蛇、食物、网格的交互
 * - 实现游戏循环（update + render）
 * - 提供游戏控制接口（开始、暂停、重置）
 */
export class Game {
  private config: GameConfig;
  private state: GameState;
  private grid: Grid;
  private snake: Snake;
  private food: Food;
  private score: number;
  private lastUpdateTime: number;
  private currentSpeed: number;
  private animationFrameId: number | null;
  private eventListeners: Map<GameEvent, Set<EventCallback>>;
  private startTime: number;

  constructor(canvas?: HTMLCanvasElement, customConfig?: Partial<GameConfig>) {
    this.config = { ...DEFAULT_CONFIG, ...customConfig };
    this.state = GameState.IDLE;
    this.grid = new Grid(this.config);
    this.snake = new Snake(this.grid.getCenter(), 3);
    this.food = new Food(this.config.gridWidth, this.config.gridHeight);
    this.score = 0;
    this.lastUpdateTime = 0;
    this.currentSpeed = this.config.initialSpeed;
    this.animationFrameId = null;
    this.eventListeners = new Map();
    this.startTime = 0;

    // 初始化事件监听列表
    Object.values(GameEvent).forEach(event => {
      this.eventListeners.set(event, new Set());
    });

    // 初始化食物位置
    this.food.spawn(this.snake);
  }

  // ========== 状态查询 ==========

  getState(): GameState {
    return this.state;
  }

  getScore(): number {
    return this.score;
  }

  getStats(): GameStats {
    return {
      score: this.score,
      snakeLength: this.snake.length,
      gameTime: this.startTime > 0 ? Date.now() - this.startTime : 0
    };
  }

  getSnake(): Snake {
    return this.snake;
  }

  getFood(): Food {
    return this.food;
  }

  getGrid(): Grid {
    return this.grid;
  }

  // ========== 游戏控制 ==========

  /**
   * 开始游戏
   */
  start(): void {
    if (this.state === GameState.RUNNING) return;

    this.state = GameState.RUNNING;
    this.startTime = Date.now();
    this.lastUpdateTime = performance.now();
    this.emit(GameEvent.STATE_CHANGED, this.state);

    this.gameLoop();
  }

  /**
   * 暂停游戏
   */
  pause(): void {
    if (this.state !== GameState.RUNNING) return;

    this.state = GameState.PAUSED;
    this.emit(GameEvent.STATE_CHANGED, this.state);

    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  /**
   * 恢复游戏
   */
  resume(): void {
    if (this.state !== GameState.PAUSED) return;

    this.state = GameState.RUNNING;
    this.lastUpdateTime = performance.now();
    this.emit(GameEvent.STATE_CHANGED, this.state);

    this.gameLoop();
  }

  /**
   * 重置游戏
   */
  reset(): void {
    this.stop();
    this.state = GameState.IDLE;
    this.score = 0;
    this.currentSpeed = this.config.initialSpeed;
    this.snake.reset(this.grid.getCenter(), 3);
    this.food.spawn(this.snake);
    this.startTime = 0;
    this.emit(GameEvent.STATE_CHANGED, this.state);
    this.emit(GameEvent.SCORE_CHANGED, this.score);
  }

  /**
   * 停止游戏循环
   */
  stop(): void {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  // ========== 游戏循环 ==========

  /**
   * 游戏主循环
   */
  private gameLoop(): void {
    if (this.state !== GameState.RUNNING) return;

    const currentTime = performance.now();
    const deltaTime = currentTime - this.lastUpdateTime;

    // 按速度控制更新频率
    if (deltaTime >= this.currentSpeed) {
      this.update();
      this.lastUpdateTime = currentTime;
    }

    this.animationFrameId = requestAnimationFrame(() => this.gameLoop());
  }

  /**
   * 游戏状态更新
   */
  private update(): void {
    // 获取蛇下一个位置
    const nextHead = this.snake.getNextHeadPosition();

    // 检查边界碰撞
    if (this.grid.isOutOfBounds(nextHead)) {
      this.gameOver();
      return;
    }

    // 移动蛇
    this.snake.move();
    this.emit(GameEvent.SNAKE_MOVED, this.snake.head);

    // 检查自身碰撞
    if (this.snake.checkSelfCollision()) {
      this.gameOver();
      return;
    }

    // 检查是否吃到食物
    if (this.food.isEaten(this.snake.head)) {
      this.handleFoodEaten();
    }
  }

  /**
   * 处理吃到食物的逻辑
   */
  private handleFoodEaten(): void {
    this.snake.grow();
    this.score += 10;

    // 加快游戏速度
    this.currentSpeed = Math.max(
      this.config.minSpeed,
      this.currentSpeed - this.config.speedIncrement
    );

    // 生成新食物
    this.food.spawn(this.snake);

    this.emit(GameEvent.FOOD_EATEN, {
      position: this.food.getPosition(),
      score: this.score
    });
    this.emit(GameEvent.SCORE_CHANGED, this.score);
  }

  /**
   * 游戏结束处理
   */
  private gameOver(): void {
    this.state = GameState.GAME_OVER;
    this.stop();
    this.emit(GameEvent.GAME_OVER, {
      score: this.score,
      snakeLength: this.snake.length,
      gameTime: Date.now() - this.startTime
    });
    this.emit(GameEvent.STATE_CHANGED, this.state);
  }

  // ========== 事件系统 ==========

  /**
   * 订阅游戏事件
   */
  on(event: GameEvent, callback: EventCallback): () => void {
    const listeners = this.eventListeners.get(event);
    if (listeners) {
      listeners.add(callback);
    }

    // 返回取消订阅函数
    return () => {
      listeners?.delete(callback);
    };
  }

  /**
   * 触发事件
   */
  private emit(event: GameEvent, data?: unknown): void {
    const listeners = this.eventListeners.get(event);
    if (listeners) {
      listeners.forEach(callback => {
        try {
          callback(event, data);
        } catch (error) {
          console.error(`Event handler error for ${event}:`, error);
        }
      });
    }
  }

  // ========== 销毁 ==========

  /**
   * 清理资源
   */
  destroy(): void {
    this.stop();
    this.eventListeners.clear();
  }
}
