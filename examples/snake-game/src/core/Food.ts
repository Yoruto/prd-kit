import { Point } from '../types';
import { Snake } from './Snake';

/**
 * 食物实体类
 * 
 * 职责：
 * - 管理食物位置
 * - 在网格中随机生成食物
 * - 确保食物不生成在蛇身上
 */
export class Food {
  private position: Point;
  private gridWidth: number;
  private gridHeight: number;

  constructor(gridWidth: number, gridHeight: number) {
    this.gridWidth = gridWidth;
    this.gridHeight = gridHeight;
    this.position = { x: 0, y: 0 };
  }

  /** 获取食物当前位置 */
  getPosition(): Point {
    return { ...this.position };
  }

  /**
   * 在网格中生成新食物
   * 
   * @param snake 蛇对象，用于避免生成在蛇身上
   * @returns 新生成的食物位置
   */
  spawn(snake: Snake): Point {
    let attempts = 0;
    const maxAttempts = this.gridWidth * this.gridHeight;

    do {
      this.position = {
        x: Math.floor(Math.random() * this.gridWidth),
        y: Math.floor(Math.random() * this.gridHeight)
      };
      attempts++;
    } while (snake.occupies(this.position) && attempts < maxAttempts);

    return { ...this.position };
  }

  /**
   * 检查蛇头是否吃到食物
   * 
   * @param headPosition 蛇头位置
   * @returns 是否吃到
   */
  isEaten(headPosition: Point): boolean {
    return headPosition.x === this.position.x &&
           headPosition.y === this.position.y;
  }

  /**
   * 设置食物位置（用于测试或特定场景）
   * 
   * @param position 指定位置
   */
  setPosition(position: Point): void {
    this.position = { ...position };
  }

  /**
   * 重置食物状态
   */
  reset(): void {
    this.position = { x: -1, y: -1 };
  }
}
