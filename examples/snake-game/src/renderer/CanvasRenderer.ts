import { IRenderable, Point, GameState, GameStats } from '../types';
import { Snake } from '../core/Snake';
import { Food } from '../core/Food';
import { Grid } from '../core/Grid';
import { RenderConfig, DEFAULT_RENDER_CONFIG, RenderUtils } from './types';

/**
 * Canvas 渲染器类
 * 
 * 职责：
 * - 使用 Canvas API 绘制游戏画面
 * - 绘制蛇、食物、网格线、UI 文字
 * - 处理游戏状态的视觉反馈
 */
export class CanvasRenderer implements IRenderable {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private grid: Grid;
  private config: RenderConfig;

  // 游戏对象引用（通过 update 方法更新）
  private snake: Snake | null = null;
  private food: Food | null = null;
  private gameState: GameState = GameState.IDLE;
  private score: number = 0;

  constructor(
    canvas: HTMLCanvasElement,
    grid: Grid,
    config: Partial<RenderConfig> = {}
  ) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Failed to get 2D context from canvas');
    }
    this.ctx = ctx;
    this.grid = grid;
    this.config = { ...DEFAULT_RENDER_CONFIG, ...config };

    // 设置 Canvas 尺寸
    this.resize();
  }

  /**
   * 更新渲染数据
   */
  update(
    snake: Snake,
    food: Food,
    gameState: GameState,
    score: number
  ): void {
    this.snake = snake;
    this.food = food;
    this.gameState = gameState;
    this.score = score;
  }

  /**
   * 调整 Canvas 尺寸以匹配网格
   */
  resize(): void {
    this.canvas.width = this.grid.getPixelWidth();
    this.canvas.height = this.grid.getPixelHeight();
  }

  /**
   * 主渲染方法
   */
  render(): void {
    this.clear();
    this.drawBackground();

    if (this.config.showGridLines) {
      this.drawGridLines();
    }

    this.drawFood();
    this.drawSnake();
    this.drawUI();

    // 根据游戏状态绘制特殊效果
    switch (this.gameState) {
      case GameState.PAUSED:
        this.drawOverlay('PAUSED', 'Press SPACE to resume');
        break;
      case GameState.IDLE:
        this.drawOverlay('SNAKE GAME', 'Press SPACE to start');
        break;
      case GameState.GAME_OVER:
        this.drawOverlay('GAME OVER', `Score: ${this.score} | Press R to restart`);
        break;
    }
  }

  /**
   * 清空画布
   */
  private clear(): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  /**
   * 绘制背景
   */
  private drawBackground(): void {
    this.ctx.fillStyle = this.config.backgroundColor;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  /**
   * 绘制网格线
   */
  private drawGridLines(): void {
    const config = this.grid.getConfig();
    this.ctx.strokeStyle = this.config.gridLineColor;
    this.ctx.lineWidth = 1;

    // 垂直线
    for (let x = 0; x <= config.gridWidth; x++) {
      const pixelX = x * config.cellSize;
      this.ctx.beginPath();
      this.ctx.moveTo(pixelX, 0);
      this.ctx.lineTo(pixelX, this.canvas.height);
      this.ctx.stroke();
    }

    // 水平线
    for (let y = 0; y <= config.gridHeight; y++) {
      const pixelY = y * config.cellSize;
      this.ctx.beginPath();
      this.ctx.moveTo(0, pixelY);
      this.ctx.lineTo(this.canvas.width, pixelY);
      this.ctx.stroke();
    }
  }

  /**
   * 绘制蛇
   */
  private drawSnake(): void {
    if (!this.snake) return;

    const config = this.grid.getConfig();
    const cellSize = config.cellSize;
    const padding = 2; // 留出间隙

    this.snake.segments.forEach((segment, index) => {
      const pixelPos = this.grid.toPixel(segment);
      const isHead = index === 0;

      // 头部使用不同颜色，身体使用渐变色
      if (isHead) {
        this.ctx.fillStyle = this.config.snakeHeadColor;
      } else {
        // 身体渐变效果
        const alpha = 1 - (index / this.snake!.segments.length) * 0.4;
        this.ctx.fillStyle = this.hexToRgba(this.config.snakeBodyColor, alpha);
      }

      // 绘制圆角矩形
      RenderUtils.drawRoundedRect(
        this.ctx,
        pixelPos.x + padding / 2,
        pixelPos.y + padding / 2,
        cellSize - padding,
        cellSize - padding,
        4
      );
      this.ctx.fill();

      // 头部添加眼睛
      if (isHead) {
        this.drawSnakeEyes(pixelPos, cellSize);
      }
    });
  }

  /**
   * 绘制蛇的眼睛
   */
  private drawSnakeEyes(position: Point, cellSize: number): void {
    const eyeSize = 3;
    const eyeOffset = cellSize / 4;

    this.ctx.fillStyle = '#ffffff';

    // 左眼
    this.ctx.beginPath();
    this.ctx.arc(
      position.x + eyeOffset,
      position.y + eyeOffset,
      eyeSize,
      0,
      Math.PI * 2
    );
    this.ctx.fill();

    // 右眼
    this.ctx.beginPath();
    this.ctx.arc(
      position.x + cellSize - eyeOffset,
      position.y + eyeOffset,
      eyeSize,
      0,
      Math.PI * 2
    );
    this.ctx.fill();
  }

  /**
   * 绘制食物
   */
  private drawFood(): void {
    if (!this.food) return;

    const config = this.grid.getConfig();
    const position = this.grid.toPixel(this.food.getPosition());
    const cellSize = config.cellSize;
    const centerX = position.x + cellSize / 2;
    const centerY = position.y + cellSize / 2;
    const radius = cellSize / 2 - 3;

    // 绘制发光效果
    const gradient = this.ctx.createRadialGradient(
      centerX, centerY, 0,
      centerX, centerY, radius * 1.5
    );
    gradient.addColorStop(0, this.config.foodColor);
    gradient.addColorStop(1, 'transparent');

    this.ctx.fillStyle = gradient;
    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, radius * 1.5, 0, Math.PI * 2);
    this.ctx.fill();

    // 绘制食物主体
    this.ctx.fillStyle = this.config.foodColor;
    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    this.ctx.fill();
  }

  /**
   * 绘制 UI
   */
  private drawUI(): void {
    this.ctx.fillStyle = this.config.textColor;
    this.ctx.font = 'bold 16px Arial, sans-serif';
    this.ctx.textAlign = 'left';
    this.ctx.textBaseline = 'top';

    // 分数显示
    this.ctx.fillText(`Score: ${this.score}`, 10, 10);

    // 蛇长度显示
    if (this.snake) {
      this.ctx.fillText(`Length: ${this.snake.length}`, 10, 30);
    }

    // 状态提示
    let hintText = '';
    switch (this.gameState) {
      case GameState.RUNNING:
        hintText = 'SPACE: Pause | Arrow keys: Move';
        break;
      case GameState.PAUSED:
        hintText = 'SPACE: Resume';
        break;
    }

    if (hintText) {
      this.ctx.font = '12px Arial, sans-serif';
      this.ctx.textAlign = 'right';
      this.ctx.fillText(hintText, this.canvas.width - 10, 10);
    }
  }

  /**
   * 绘制覆盖层（用于暂停、游戏结束等状态）
   */
  private drawOverlay(title: string, subtitle: string): void {
    // 半透明背景
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // 标题
    this.ctx.fillStyle = this.config.textColor;
    this.ctx.font = 'bold 36px Arial, sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(title, this.canvas.width / 2, this.canvas.height / 2 - 20);

    // 副标题
    this.ctx.font = '18px Arial, sans-serif';
    this.ctx.fillText(subtitle, this.canvas.width / 2, this.canvas.height / 2 + 20);
  }

  /**
   * 将 hex 颜色转换为 rgba
   */
  private hexToRgba(hex: string, alpha: number): string {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
}
