import { describe, it, expect, beforeEach } from 'vitest';
import { Grid } from '../../src/core/Grid';
import { Point, GameConfig } from '../../src/types';

describe('Grid', () => {
  let grid: Grid;
  const config: GameConfig = {
    gridWidth: 20,
    gridHeight: 15,
    cellSize: 25,
    initialSpeed: 150,
    speedIncrement: 5,
    minSpeed: 50
  };

  beforeEach(() => {
    grid = new Grid(config);
  });

  describe('边界检查', () => {
    it('网格内的点应该在边界内', () => {
      expect(grid.isInBounds({ x: 0, y: 0 })).toBe(true);
      expect(grid.isInBounds({ x: 10, y: 10 })).toBe(true);
      expect(grid.isInBounds({ x: 19, y: 14 })).toBe(true);
    });

    it('负坐标应该在边界外', () => {
      expect(grid.isInBounds({ x: -1, y: 5 })).toBe(false);
      expect(grid.isInBounds({ x: 5, y: -1 })).toBe(false);
    });

    it('超出宽度的点应该在边界外', () => {
      expect(grid.isInBounds({ x: 20, y: 5 })).toBe(false);
      expect(grid.isInBounds({ x: 100, y: 5 })).toBe(false);
    });

    it('超出高度的点应该在边界外', () => {
      expect(grid.isInBounds({ x: 5, y: 15 })).toBe(false);
      expect(grid.isInBounds({ x: 5, y: 100 })).toBe(false);
    });

    it('isOutOfBounds 应该是 isInBounds 的相反', () => {
      const point: Point = { x: 5, y: 5 };
      expect(grid.isOutOfBounds(point)).toBe(!grid.isInBounds(point));
    });
  });

  describe('坐标转换', () => {
    it('网格坐标应该正确转换为像素坐标', () => {
      expect(grid.toPixel({ x: 0, y: 0 })).toEqual({ x: 0, y: 0 });
      expect(grid.toPixel({ x: 1, y: 1 })).toEqual({ x: 25, y: 25 });
      expect(grid.toPixel({ x: 10, y: 5 })).toEqual({ x: 250, y: 125 });
    });

    it('像素坐标应该正确转换为网格坐标', () => {
      expect(grid.toGrid({ x: 0, y: 0 })).toEqual({ x: 0, y: 0 });
      expect(grid.toGrid({ x: 25, y: 25 })).toEqual({ x: 1, y: 1 });
      expect(grid.toGrid({ x: 49, y: 74 })).toEqual({ x: 1, y: 2 });
    });

    it('转换应该是可逆的（在整数倍情况下）', () => {
      const original: Point = { x: 5, y: 7 };
      const pixel = grid.toPixel(original);
      const backToGrid = grid.toGrid(pixel);
      expect(backToGrid).toEqual(original);
    });
  });

  describe('尺寸计算', () => {
    it('像素宽度应该正确计算', () => {
      expect(grid.getPixelWidth()).toBe(20 * 25); // 500
    });

    it('像素高度应该正确计算', () => {
      expect(grid.getPixelHeight()).toBe(15 * 25); // 375
    });

    it('应该返回配置的副本', () => {
      const returnedConfig = grid.getConfig();
      expect(returnedConfig).toEqual(config);
      
      // 修改返回的配置不应该影响原配置
      returnedConfig.gridWidth = 100;
      expect(grid.getConfig().gridWidth).toBe(20);
    });
  });

  describe('中心点计算', () => {
    it('应该正确计算网格中心', () => {
      const center = grid.getCenter();
      expect(center).toEqual({ x: 10, y: 7 }); // floor(20/2), floor(15/2)
    });
  });
});
