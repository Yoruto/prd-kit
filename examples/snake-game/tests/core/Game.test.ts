import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Game } from '../../src/core/Game';
import { Direction, GameState, GameEvent } from '../../src/types';

describe('Game', () => {
  let game: Game;

  beforeEach(() => {
    game = new Game(undefined, {
      gridWidth: 10,
      gridHeight: 10,
      cellSize: 20,
      initialSpeed: 100,
      speedIncrement: 5,
      minSpeed: 50
    });
  });

  afterEach(() => {
    game.destroy();
  });

  describe('初始化', () => {
    it('初始状态应该是 IDLE', () => {
      expect(game.getState()).toBe(GameState.IDLE);
    });

    it('初始分数应该是 0', () => {
      expect(game.getScore()).toBe(0);
    });

    it('应该有蛇实例', () => {
      expect(game.getSnake()).toBeDefined();
      expect(game.getSnake().length).toBeGreaterThan(0);
    });

    it('应该有食物实例', () => {
      expect(game.getFood()).toBeDefined();
    });
  });

  describe('游戏状态控制', () => {
    it('start() 应该将状态改为 RUNNING', () => {
      game.start();
      expect(game.getState()).toBe(GameState.RUNNING);
    });

    it('pause() 应该将状态改为 PAUSED', () => {
      game.start();
      game.pause();
      expect(game.getState()).toBe(GameState.PAUSED);
    });

    it('resume() 应该将状态恢复为 RUNNING', () => {
      game.start();
      game.pause();
      game.resume();
      expect(game.getState()).toBe(GameState.RUNNING);
    });

    it('reset() 应该重置到 IDLE 状态', () => {
      game.start();
      game.reset();
      expect(game.getState()).toBe(GameState.IDLE);
    });

    it('reset() 应该重置分数', () => {
      game.start();
      // 模拟一些操作后重置
      game.reset();
      expect(game.getScore()).toBe(0);
    });
  });

  describe('事件系统', () => {
    it('应该能够订阅事件', () => {
      const callback = vi.fn();
      game.on(GameEvent.STATE_CHANGED, callback);

      game.start();

      expect(callback).toHaveBeenCalled();
    });

    it('应该能够取消订阅事件', () => {
      const callback = vi.fn();
      const unsubscribe = game.on(GameEvent.STATE_CHANGED, callback);

      unsubscribe();
      game.start();

      expect(callback).not.toHaveBeenCalled();
    });

    it('GAME_OVER 事件应该包含游戏数据', () => {
      const callback = vi.fn();
      game.on(GameEvent.GAME_OVER, callback);

      // 强制触发游戏结束（撞墙）
      const snake = game.getSnake();
      while (snake.head.x < 10) {
        snake.move();
      }

      expect(callback).toHaveBeenCalledWith(
        GameEvent.GAME_OVER,
        expect.objectContaining({
          score: expect.any(Number),
          snakeLength: expect.any(Number),
          gameTime: expect.any(Number)
        })
      );
    });
  });

  describe('游戏统计', () => {
    it('getStats() 应该返回游戏统计信息', () => {
      const stats = game.getStats();

      expect(stats).toHaveProperty('score');
      expect(stats).toHaveProperty('snakeLength');
      expect(stats).toHaveProperty('gameTime');
    });

    it('游戏开始后 gameTime 应该增加', () => {
      game.start();

      // 等待一小段时间
      const startTime = Date.now();
      while (Date.now() - startTime < 50) {
        // 空循环等待
      }

      const stats = game.getStats();
      expect(stats.gameTime).toBeGreaterThan(0);
    });
  });

  describe('网格系统', () => {
    it('应该返回网格实例', () => {
      expect(game.getGrid()).toBeDefined();
    });

    it('网格应该有正确的尺寸', () => {
      const grid = game.getGrid();
      const config = grid.getConfig();

      expect(config.gridWidth).toBe(10);
      expect(config.gridHeight).toBe(10);
    });
  });

  describe('食物交互', () => {
    it('初始时应该生成食物', () => {
      const food = game.getFood();
      const position = food.getPosition();

      expect(position.x).toBeGreaterThanOrEqual(0);
      expect(position.x).toBeLessThan(10);
      expect(position.y).toBeGreaterThanOrEqual(0);
      expect(position.y).toBeLessThan(10);
    });
  });
});
