/**
 * 贪吃蛇游戏 - 共享类型定义
 */

/** 二维坐标点 */
export interface Point {
  x: number;
  y: number;
}

/** 方向枚举 */
export enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT'
}

/** 游戏状态枚举 */
export enum GameState {
  IDLE = 'IDLE',         // 等待开始
  RUNNING = 'RUNNING',   // 游戏中
  PAUSED = 'PAUSED',     // 暂停
  GAME_OVER = 'GAME_OVER' // 游戏结束
}

/** 游戏配置 */
export interface GameConfig {
  /** 网格宽度（格数） */
  gridWidth: number;
  /** 网格高度（格数） */
  gridHeight: number;
  /** 每格像素大小 */
  cellSize: number;
  /** 初始速度（毫秒/帧） */
  initialSpeed: number;
  /** 速度增量（每吃一个食物减少的毫秒数） */
  speedIncrement: number;
  /** 最小速度限制（毫秒/帧） */
  minSpeed: number;
}

/** 游戏事件类型 */
export enum GameEvent {
  STATE_CHANGED = 'STATE_CHANGED',
  SCORE_CHANGED = 'SCORE_CHANGED',
  SNAKE_MOVED = 'SNAKE_MOVED',
  FOOD_EATEN = 'FOOD_EATEN',
  GAME_OVER = 'GAME_OVER'
}

/** 游戏统计信息 */
export interface GameStats {
  score: number;
  snakeLength: number;
  gameTime: number;
}

/** 可渲染接口 */
export interface IRenderable {
  render(ctx: CanvasRenderingContext2D): void;
}

/** 游戏循环接口 */
export interface IGameLoop {
  start(): void;
  pause(): void;
  resume(): void;
  stop(): void;
}

/** 输入处理接口 */
export interface IInputHandler {
  setup(): void;
  teardown(): void;
}

/** 默认游戏配置 */
export const DEFAULT_CONFIG: GameConfig = {
  gridWidth: 20,
  gridHeight: 20,
  cellSize: 20,
  initialSpeed: 150,
  speedIncrement: 5,
  minSpeed: 50
};
