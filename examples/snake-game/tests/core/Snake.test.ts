import { describe, it, expect } from 'vitest';
import { Snake } from '../../src/core/Snake';
import { Direction, Point } from '../../src/types';

describe('Snake', () => {
  describe('初始化', () => {
    it('应该使用正确的长度初始化', () => {
      const startPos: Point = { x: 5, y: 5 };
      const snake = new Snake(startPos, 3);

      expect(snake.segments).toHaveLength(3);
      expect(snake.length).toBe(3);
    });

    it('蛇头应该在起始位置', () => {
      const startPos: Point = { x: 5, y: 5 };
      const snake = new Snake(startPos, 3);

      expect(snake.head).toEqual(startPos);
    });

    it('蛇身应该向右延伸', () => {
      const startPos: Point = { x: 5, y: 5 };
      const snake = new Snake(startPos, 3);

      expect(snake.segments[0]).toEqual({ x: 5, y: 5 }); // 头部
      expect(snake.segments[1]).toEqual({ x: 4, y: 5 }); // 第二段
      expect(snake.segments[2]).toEqual({ x: 3, y: 5 }); // 第三段
    });

    it('初始方向应该是向右', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);
      expect(snake.currentDirection).toBe(Direction.RIGHT);
    });
  });

  describe('移动', () => {
    it('应该向当前方向移动', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);

      snake.move();

      expect(snake.head).toEqual({ x: 6, y: 5 });
    });

    it('移动后应该保持相同长度', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);
      const initialLength = snake.length;

      snake.move();

      expect(snake.length).toBe(initialLength);
    });

    it('移动后尾部应该消失', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);
      const originalTail = snake.segments[snake.segments.length - 1];

      snake.move();
      const newTail = snake.segments[snake.segments.length - 1];

      expect(newTail).not.toEqual(originalTail);
    });
  });

  describe('方向控制', () => {
    it('应该能改变方向', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);

      snake.setDirection(Direction.UP);
      snake.move();

      expect(snake.head).toEqual({ x: 5, y: 4 });
    });

    it('不能直接反向移动（向右时不能直接向左）', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);

      snake.setDirection(Direction.LEFT);
      snake.move();

      // 应该仍然向右移动
      expect(snake.head).toEqual({ x: 6, y: 5 });
    });

    it('不能直接反向移动（向上时不能直接向下）', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);

      snake.setDirection(Direction.UP);
      snake.move();
      snake.setDirection(Direction.DOWN);
      snake.move();

      // 应该继续向上移动
      expect(snake.head).toEqual({ x: 5, y: 3 });
    });

    it('应该支持方向改变（向上后可以向左或向右）', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);

      snake.setDirection(Direction.UP);
      snake.move();
      snake.setDirection(Direction.LEFT);
      snake.move();

      expect(snake.head).toEqual({ x: 4, y: 4 });
    });
  });

  describe('成长', () => {
    it('成长后移动应该增加长度', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);

      snake.grow();
      snake.move();

      expect(snake.length).toBe(4);
    });

    it('成长多次应该正确增加长度', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);

      snake.grow(3);
      snake.move();

      expect(snake.length).toBe(6);
    });

    it('成长后尾部应该保持不变', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);
      const originalTail = { ...snake.segments[snake.segments.length - 1] };

      snake.grow();
      snake.move();
      const newTail = snake.segments[snake.segments.length - 1];

      expect(newTail).toEqual(originalTail);
    });
  });

  describe('碰撞检测', () => {
    it('没有碰撞时不应该报告自碰撞', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);

      expect(snake.checkSelfCollision()).toBe(false);
    });

    it('应该检测到自碰撞', () => {
      // 创建一个会自我碰撞的场景
      const snake = new Snake({ x: 5, y: 5 }, 5);

      // 制造一个绕圈路径
      snake.setDirection(Direction.UP);
      snake.move();
      snake.setDirection(Direction.LEFT);
      snake.move();
      snake.setDirection(Direction.DOWN);
      snake.move();

      expect(snake.checkSelfCollision()).toBe(true);
    });

    it('should check if a point is occupied', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);

      expect(snake.occupies({ x: 5, y: 5 })).toBe(true); // 头部
      expect(snake.occupies({ x: 4, y: 5 })).toBe(true); // 身体
      expect(snake.occupies({ x: 10, y: 10 })).toBe(false); // 空位置
    });
  });

  describe('位置预测', () => {
    it('应该能预测下一个头部位置', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);

      const nextPos = snake.getNextHeadPosition();

      expect(nextPos).toEqual({ x: 6, y: 5 });
    });

    it('预测位置应该考虑方向改变', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);

      snake.setDirection(Direction.UP);
      const nextPos = snake.getNextHeadPosition();

      expect(nextPos).toEqual({ x: 5, y: 4 });
    });
  });

  describe('重置', () => {
    it('重置后应该回到初始状态', () => {
      const snake = new Snake({ x: 5, y: 5 }, 3);

      snake.move();
      snake.move();
      snake.grow();
      snake.reset({ x: 10, y: 10 }, 4);

      expect(snake.head).toEqual({ x: 10, y: 10 });
      expect(snake.length).toBe(4);
      expect(snake.currentDirection).toBe(Direction.RIGHT);
    });
  });
});
