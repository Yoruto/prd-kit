import { Point, Direction } from '../types';

/**
 * 蛇实体类
 * 
 * 职责：
 * - 管理蛇的身体段（坐标数组）
 * - 处理移动逻辑（前进、转向、成长）
 * - 提供碰撞检测能力
 */
export class Snake {
  private body: Point[];
  private direction: Direction;
  private pendingGrowth: number;
  private inputBuffer: Direction[];

  constructor(startPosition: Point, initialLength: number = 3) {
    this.body = [];
    for (let i = 0; i < initialLength; i++) {
      this.body.push({ x: startPosition.x - i, y: startPosition.y });
    }
    this.direction = Direction.RIGHT;
    this.pendingGrowth = 0;
    this.inputBuffer = [];
  }

  /** 获取蛇头位置 */
  get head(): Point {
    return this.body[0];
  }

  /** 获取蛇身所有段（只读） */
  get segments(): readonly Point[] {
    return this.body;
  }

  /** 获取当前长度 */
  get length(): number {
    return this.body.length;
  }

  /** 获取当前移动方向 */
  get currentDirection(): Direction {
    return this.direction;
  }

  /**
   * 设置新的移动方向
   * 
   * 约束：
   * - 不能直接反向移动（例如向右时不能直接向左）
   * - 方向变更会在下一次移动时生效
   */
  setDirection(newDirection: Direction): void {
    // 如果输入缓冲区已满，忽略新输入
    if (this.inputBuffer.length >= 2) {
      return;
    }

    // 获取实际要比较的方向（考虑缓冲区中已有的方向）
    const effectiveDirection = this.inputBuffer.length > 0
      ? this.inputBuffer[this.inputBuffer.length - 1]
      : this.direction;

    // 防止反向移动
    if (this.isOppositeDirection(newDirection, effectiveDirection)) {
      return;
    }

    this.inputBuffer.push(newDirection);
  }

  /**
   * 移动蛇
   * 
   * 逻辑：
   * 1. 先处理输入缓冲区中的方向
   * 2. 计算新头部位置
   * 3. 将新头部添加到身体前
   * 4. 如果不需要成长，移除尾部
   */
  move(): void {
    // 处理输入缓冲区
    if (this.inputBuffer.length > 0) {
      this.direction = this.inputBuffer.shift()!;
    }

    const newHead = this.calculateNewHead();
    this.body.unshift(newHead);

    if (this.pendingGrowth > 0) {
      this.pendingGrowth--;
    } else {
      this.body.pop();
    }
  }

  /**
   * 让蛇成长
   * @param amount 成长的段数（默认1）
   */
  grow(amount: number = 1): void {
    this.pendingGrowth += amount;
  }

  /**
   * 检查是否撞到自身
   */
  checkSelfCollision(): boolean {
    const head = this.head;
    // 从第二节开始检查
    for (let i = 1; i < this.body.length; i++) {
      if (head.x === this.body[i].x && head.y === this.body[i].y) {
        return true;
      }
    }
    return false;
  }

  /**
   * 检查某个位置是否被蛇身占据
   */
  occupies(point: Point): boolean {
    return this.body.some(segment =>
      segment.x === point.x && segment.y === point.y
    );
  }

  /**
   * 获取蛇即将到达的下一个位置（用于碰撞预判）
   */
  getNextHeadPosition(): Point {
    return this.calculateNewHead();
  }

  /**
   * 重置蛇的状态
   */
  reset(position: Point, length: number = 3): void {
    this.body = [];
    for (let i = 0; i < length; i++) {
      this.body.push({ x: position.x - i, y: position.y });
    }
    this.direction = Direction.RIGHT;
    this.pendingGrowth = 0;
    this.inputBuffer = [];
  }

  private calculateNewHead(): Point {
    const head = this.head;
    switch (this.direction) {
      case Direction.UP:
        return { x: head.x, y: head.y - 1 };
      case Direction.DOWN:
        return { x: head.x, y: head.y + 1 };
      case Direction.LEFT:
        return { x: head.x - 1, y: head.y };
      case Direction.RIGHT:
        return { x: head.x + 1, y: head.y };
    }
  }

  private isOppositeDirection(dir1: Direction, dir2: Direction): boolean {
    const opposites: Record<Direction, Direction> = {
      [Direction.UP]: Direction.DOWN,
      [Direction.DOWN]: Direction.UP,
      [Direction.LEFT]: Direction.RIGHT,
      [Direction.RIGHT]: Direction.LEFT
    };
    return opposites[dir1] === dir2;
  }
}
