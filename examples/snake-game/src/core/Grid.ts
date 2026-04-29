import { Point, GameConfig } from '../types';

/**
 * 网格系统类
 * 
 * 职责：
 * - 管理游戏网格的边界
 * - 提供坐标转换功能（网格坐标 <-> 像素坐标）
 * - 边界碰撞检测
 */
export class Grid {
  private config: GameConfig;

  constructor(config: GameConfig) {
    this.config = config;
  }

  /**
   * 检查坐标是否在网格范围内
   */
  isInBounds(point: Point): boolean {
    return point.x >= 0 &&
           point.x < this.config.gridWidth &&
           point.y >= 0 &&
           point.y < this.config.gridHeight;
  }

  /**
   * 检查坐标是否超出边界（用于碰撞检测）
   */
  isOutOfBounds(point: Point): boolean {
    return !this.isInBounds(point);
  }

  /**
   * 将网格坐标转换为像素坐标
   */
  toPixel(point: Point): Point {
    return {
      x: point.x * this.config.cellSize,
      y: point.y * this.config.cellSize
    };
  }

  /**
   * 将像素坐标转换为网格坐标
   */
  toGrid(pixel: Point): Point {
    return {
      x: Math.floor(pixel.x / this.config.cellSize),
      y: Math.floor(pixel.y / this.config.cellSize)
    };
  }

  /**
   * 获取网格总像素宽度
   */
  getPixelWidth(): number {
    return this.config.gridWidth * this.config.cellSize;
  }

  /**
   * 获取网格总像素高度
   */
  getPixelHeight(): number {
    return this.config.gridHeight * this.config.cellSize;
  }

  /**
   * 获取网格中心点
   */
  getCenter(): Point {
    return {
      x: Math.floor(this.config.gridWidth / 2),
      y: Math.floor(this.config.gridHeight / 2)
    };
  }

  /**
   * 获取配置
   */
  getConfig(): GameConfig {
    return { ...this.config };
  }
}
