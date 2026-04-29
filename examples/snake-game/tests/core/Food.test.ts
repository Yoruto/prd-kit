import { describe, it, expect, beforeEach } from 'vitest';
import { Food } from '../../src/core/Food';
import { Snake } from '../../src/core/Snake';

describe('Food', () => {
  let food: Food;
  let snake: Snake;

  beforeEach(() => {
    food = new Food(10, 10);
    snake = new Snake({ x: 5, y: 5 }, 3);
  });

  describe('初始化', () => {
    it('初始位置应该为 (-1, -1)', () => {
      const position = food.getPosition();
      expect(position).toEqual({ x: -1, y: -1 });
    });

    it('重置后位置应该为 (-1, -1)', () => {
      food.spawn(snake);
      food.reset();
      const position = food.getPosition();
      expect(position).toEqual({ x: -1, y: -1 });
    });
  });

  describe('生成食物', () => {
    it('生成的食物应该在网格范围内', () => {
      food.spawn(snake);
      const position = food.getPosition();

      expect(position.x).toBeGreaterThanOrEqual(0);
      expect(position.x).toBeLessThan(10);
      expect(position.y).toBeGreaterThanOrEqual(0);
      expect(position.y).toBeLessThan(10);
    });

    it('生成的食物不应该在蛇身上', () => {
      // 多次生成，检查是否避开蛇身
      for (let i = 0; i < 20; i++) {
        food.spawn(snake);
        const position = food.getPosition();
        expect(snake.occupies(position)).toBe(false);
      }
    });

    it('可以手动设置食物位置', () => {
      food.setPosition({ x: 3, y: 4 });
      expect(food.getPosition()).toEqual({ x: 3, y: 4 });
    });
  });

  describe('吃食物检测', () => {
    it('当蛇头在食物位置时应该检测到被吃', () => {
      food.setPosition({ x: 5, y: 5 });
      expect(food.isEaten({ x: 5, y: 5 })).toBe(true);
    });

    it('当蛇头不在食物位置时不应该检测到被吃', () => {
      food.setPosition({ x: 5, y: 5 });
      expect(food.isEaten({ x: 3, y: 3 })).toBe(false);
    });

    it('蛇头部分重合也不应该算被吃', () => {
      food.setPosition({ x: 5, y: 5 });
      expect(food.isEaten({ x: 5, y: 6 })).toBe(false);
      expect(food.isEaten({ x: 6, y: 5 })).toBe(false);
    });
  });
});
