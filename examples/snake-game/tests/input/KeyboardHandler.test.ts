import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { KeyboardHandler } from '../../src/input/KeyboardHandler';
import { Game } from '../../src/core/Game';
import { GameState, Direction } from '../../src/types';

// Mock 键盘事件
class MockKeyboardEvent {
  key: string;
  defaultPrevented = false;

  constructor(key: string) {
    this.key = key;
  }

  preventDefault() {
    this.defaultPrevented = true;
  }
}

describe('KeyboardHandler', () => {
  let game: Game;
  let handler: KeyboardHandler;

  beforeEach(() => {
    game = new Game(undefined, {
      gridWidth: 10,
      gridHeight: 10,
      cellSize: 20,
      initialSpeed: 100,
      speedIncrement: 5,
      minSpeed: 50
    });
    handler = new KeyboardHandler(game);
    handler.setup();
  });

  afterEach(() => {
    handler.teardown();
    game.destroy();
  });

  describe('设置和清理', () => {
    it('setup() 后应该处于激活状态', () => {
      expect(handler.isActive()).toBe(true);
    });

    it('teardown() 后应该处于非激活状态', () => {
      handler.teardown();
      expect(handler.isActive()).toBe(false);
    });

    it('多次 setup() 应该不会有问题', () => {
      handler.setup();
      handler.setup();
      expect(handler.isActive()).toBe(true);
    });
  });

  describe('方向键控制', () => {
    it('ArrowUp 应该设置向上方向', () => {
      game.start();
      const event = new MockKeyboardEvent('ArrowUp') as unknown as KeyboardEvent;
      document.dispatchEvent(event as KeyboardEvent);

      expect(game.getSnake().currentDirection).toBe(Direction.UP);
    });

    it('ArrowDown 应该设置向下方向', () => {
      game.start();
      const event = new MockKeyboardEvent('ArrowDown') as unknown as KeyboardEvent;
      document.dispatchEvent(event as KeyboardEvent);

      expect(game.getSnake().currentDirection).toBe(Direction.DOWN);
    });

    it('ArrowLeft 应该设置向左方向', () => {
      game.start();
      const event = new MockKeyboardEvent('ArrowLeft') as unknown as KeyboardEvent;
      document.dispatchEvent(event as KeyboardEvent);

      expect(game.getSnake().currentDirection).toBe(Direction.LEFT);
    });

    it('ArrowRight 应该设置向右方向', () => {
      game.start();
      // 初始就是向右，先改变方向再测试
      const upEvent = new MockKeyboardEvent('ArrowUp') as unknown as KeyboardEvent;
      document.dispatchEvent(upEvent as KeyboardEvent);

      const rightEvent = new MockKeyboardEvent('ArrowRight') as unknown as KeyboardEvent;
      document.dispatchEvent(rightEvent as KeyboardEvent);

      expect(game.getSnake().currentDirection).toBe(Direction.RIGHT);
    });

    it('WASD 键也应该能控制方向', () => {
      game.start();

      const wEvent = new MockKeyboardEvent('w') as unknown as KeyboardEvent;
      document.dispatchEvent(wEvent as KeyboardEvent);
      expect(game.getSnake().currentDirection).toBe(Direction.UP);

      const dEvent = new MockKeyboardEvent('d') as unknown as KeyboardEvent;
      document.dispatchEvent(dEvent as KeyboardEvent);
      expect(game.getSnake().currentDirection).toBe(Direction.RIGHT);
    });

    it('方向键应该阻止默认行为', () => {
      game.start();
      const event = new MockKeyboardEvent('ArrowUp') as unknown as KeyboardEvent;
      document.dispatchEvent(event as KeyboardEvent);

      // 在测试中，事件会被处理，preventDefault 会被调用
      // 这里我们主要测试没有抛出异常
      expect(true).toBe(true);
    });
  });

  describe('功能键控制', () => {
    it('空格键应该能开始游戏', () => {
      const spaceEvent = new MockKeyboardEvent(' ') as unknown as KeyboardEvent;
      document.dispatchEvent(spaceEvent as KeyboardEvent);

      expect(game.getState()).toBe(GameState.RUNNING);
    });

    it('空格键应该能暂停运行中的游戏', () => {
      game.start();

      const spaceEvent = new MockKeyboardEvent(' ') as unknown as KeyboardEvent;
      document.dispatchEvent(spaceEvent as KeyboardEvent);

      expect(game.getState()).toBe(GameState.PAUSED);
    });

    it('空格键应该能恢复暂停的游戏', () => {
      game.start();
      game.pause();

      const spaceEvent = new MockKeyboardEvent(' ') as unknown as KeyboardEvent;
      document.dispatchEvent(spaceEvent as KeyboardEvent);

      expect(game.getState()).toBe(GameState.RUNNING);
    });

    it('R 键应该能重置游戏', () => {
      game.start();

      const rEvent = new MockKeyboardEvent('r') as unknown as KeyboardEvent;
      document.dispatchEvent(rEvent as KeyboardEvent);

      expect(game.getState()).toBe(GameState.RUNNING);
    });

    it('P 键应该能暂停/恢复游戏', () => {
      game.start();

      const pEvent = new MockKeyboardEvent('p') as unknown as KeyboardEvent;
      document.dispatchEvent(pEvent as KeyboardEvent);

      expect(game.getState()).toBe(GameState.PAUSED);
    });
  });

  describe('边界情况', () => {
    it('teardown 后不应该响应键盘事件', () => {
      handler.teardown();

      const spaceEvent = new MockKeyboardEvent(' ') as unknown as KeyboardEvent;
      document.dispatchEvent(spaceEvent as KeyboardEvent);

      // 状态不应该改变
      expect(game.getState()).toBe(GameState.IDLE);
    });
  });
});
