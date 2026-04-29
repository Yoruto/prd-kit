---
design_name: Snake Game（贪吃蛇）
current_version: v0.1
last_updated: 2026-04-29
status: stable
---

# 贪吃蛇游戏设计文档

## 版本历史

| 版本 | 日期 | 主要变更 | 文档链接 |
|------|------|----------|----------|
| v0.1 | 2026-04-29 | 初始 MVP 版本 | [v0.1](versions/v0.1-mvp.md) |

## 项目概述

### 背景与目标
- **解决的问题**：提供一个经典的贪吃蛇游戏示例，展示 HTML5 + TypeScript 的游戏开发模式
- **目标用户**：前端开发者、游戏开发学习者
- **成功指标**：
  - 游戏运行流畅（60 FPS）
  - 代码结构清晰，易于理解
  - 展示 PRD 驱动开发流程

### 核心功能
1. 经典贪吃蛇玩法（移动、吃食物、成长）
2. 键盘方向键控制
3. 碰撞检测（墙壁、自身）
4. 分数统计
5. 游戏结束与重新开始

## 核心设计

### 1. 系统架构

```
┌─────────────────────────────────────┐
│           渲染层 (Renderer)            │
│     CanvasRenderer - 负责绘制画面       │
└──────────────┬────────────────────────┘
               │
┌──────────────▼────────────────────────┐
│           游戏逻辑层 (Core)            │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ │
│  │  Game   │ │  Snake  │ │  Food   │ │
│  │ 控制器  │ │  蛇实体  │ │  食物   │ │
│  └─────────┘ └─────────┘ └─────────┘ │
└──────────────┬────────────────────────┘
               │
┌──────────────▼────────────────────────┐
│           输入层 (Input)               │
│     KeyboardHandler - 键盘事件处理      │
└───────────────────────────────────────┘
```

### 2. 技术栈

| 层级 | 技术选型 | 版本 |
|------|----------|------|
| 语言 | TypeScript | 5.3+ |
| 构建 | Vite | 5.0+ |
| 测试 | Vitest | 1.0+ |
| 渲染 | HTML5 Canvas | - |
| 样式 | CSS3 | - |

### 3. 数据模型

```typescript
// 坐标点
interface Point {
  x: number;  // 网格 X 坐标
  y: number;  // 网格 Y 坐标
}

// 方向枚举
enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT'
}

// 游戏状态
enum GameState {
  IDLE = 'IDLE',       // 等待开始
  RUNNING = 'RUNNING', // 游戏中
  PAUSED = 'PAUSED',   // 暂停
  GAME_OVER = 'GAME_OVER' // 结束
}

// 游戏配置
interface GameConfig {
  gridWidth: number;    // 网格宽度（格数）
  gridHeight: number;   // 网格高度（格数）
  cellSize: number;     // 每格像素大小
  initialSpeed: number; // 初始速度（毫秒/帧）
  speedIncrement: number; // 速度增长
}
```

### 4. 模块清单

| 模块 | 版本引入 | 状态 | 说明 |
|------|----------|------|------|
| Core/Game | v0.1 | draft | 游戏主控制器，管理状态循环 |
| Core/Snake | v0.1 | draft | 蛇实体，移动、成长、碰撞检测 |
| Core/Food | v0.1 | draft | 食物生成与管理 |
| Core/Grid | v0.1 | draft | 网格系统，坐标转换 |
| Renderer/Canvas | v0.1 | draft | Canvas 渲染实现 |
| Input/Keyboard | v0.1 | draft | 键盘输入处理 |

## 接口设计

### 游戏循环接口

```typescript
interface IGameLoop {
  start(): void;    // 开始游戏循环
  pause(): void;    // 暂停
  resume(): void;   // 恢复
  stop(): void;     // 停止
}
```

### 可渲染接口

```typescript
interface IRenderable {
  render(ctx: CanvasRenderingContext2D): void;
}
```

## 待办事项
- [ ] v0.2：添加计分板、最高分记录
- [ ] v0.3：添加音效、动画效果
- [ ] v0.4：移动端触摸控制支持
