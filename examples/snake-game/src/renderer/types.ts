import { Point, GameConfig } from '../types';

/**
 * 渲染配置
 */
export interface RenderConfig {
  backgroundColor: string;
  snakeHeadColor: string;
  snakeBodyColor: string;
  foodColor: string;
  gridLineColor: string;
  textColor: string;
  showGridLines: boolean;
}

/** 默认渲染配置 */
export const DEFAULT_RENDER_CONFIG: RenderConfig = {
  backgroundColor: '#1a1a2e',
  snakeHeadColor: '#4ecca3',
  snakeBodyColor: '#45b08c',
  foodColor: '#ff6b6b',
  gridLineColor: '#2d2d44',
  textColor: '#ffffff',
  showGridLines: true
};

/**
 * 渲染工具函数
 */
export class RenderUtils {
  /**
   * 绘制圆角矩形
   */
  static drawRoundedRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number
  ): void {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  /**
   * 绘制带阴影的矩形
   */
  static drawShadowRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    width: number,
    height: number,
    color: string,
    shadowColor: string = 'rgba(0,0,0,0.3)'
  ): void {
    // 绘制阴影
    ctx.fillStyle = shadowColor;
    ctx.fillRect(x + 2, y + 2, width, height);

    // 绘制主体
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  }

  /**
   * 计算居中位置
   */
  static calculateCenterPosition(
    canvasWidth: number,
    canvasHeight: number,
    elementWidth: number,
    elementHeight: number
  ): Point {
    return {
      x: (canvasWidth - elementWidth) / 2,
      y: (canvasHeight - elementHeight) / 2
    };
  }
}
