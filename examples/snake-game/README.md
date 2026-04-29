# 🐍 贪吃蛇游戏示例（Snake Game）

一个使用 **TypeScript + HTML5 Canvas** 开发的经典贪吃蛇游戏，完整展示 **PRD 驱动开发**的四阶段工作流程。

## 📋 项目概览

本项目是 `prd-kit` 的完整示例，演示如何：
- 从设计文档到 PRD 的转化
- 从规划到实现的落地
- 分层架构设计（Core / Renderer / Input）
- 单元测试覆盖

## 🎯 技术栈

| 层级 | 技术 | 说明 |
|------|------|------|
| 语言 | TypeScript 5.3+ | 强类型、可维护的代码 |
| 构建 | Vite 5.0+ | 快速开发服务器、优化构建 |
| 测试 | Vitest 1.0+ | 单元测试、覆盖率报告 |
| 渲染 | HTML5 Canvas | 高性能游戏画面渲染 |
| 样式 | CSS3 | 响应式、现代化 UI |

## 📁 项目结构

```
snake-game/
├── config/
│   └── PROJECT.md              # 项目配置
├── docs/
│   ├── design/snake-game/
│   │   ├── README.md           # 设计文档（设计阶段产出）
│   │   └── versions/v0.1-mvp.md # 版本历史
│   └── prd/active/
│       └── snake-game.md       # PRD 文档（设计阶段产出）
├── src/
│   ├── core/                   # 游戏核心逻辑（纯逻辑，可测试）
│   │   ├── Snake.ts            # 蛇实体
│   │   ├── Food.ts             # 食物实体
│   │   ├── Grid.ts             # 网格系统
│   │   └── Game.ts             # 游戏主控制器
│   ├── renderer/               # 渲染层
│   │   ├── CanvasRenderer.ts   # Canvas 渲染器
│   │   └── types.ts            # 渲染类型
│   ├── input/                  # 输入处理
│   │   └── KeyboardHandler.ts  # 键盘控制器
│   ├── types/
│   │   └── index.ts            # 共享类型定义
│   ├── main.ts                 # 应用入口
│   └── styles.css              # 样式
├── tests/                      # 测试文件
│   ├── core/
│   │   ├── Snake.test.ts
│   │   ├── Food.test.ts
│   │   ├── Grid.test.ts
│   │   └── Game.test.ts
│   └── input/
│       └── KeyboardHandler.test.ts
├── public/
│   └── index.html              # HTML 入口
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md                   # 本文件
```

## 🚀 快速开始

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
pnpm dev
```

然后访问 `http://localhost:3000`

### 构建生产版本

```bash
pnpm build
```

### 运行测试

```bash
# 运行所有测试
pnpm test

# 监视模式
pnpm test:watch

# 生成覆盖率报告
pnpm test:coverage
```

### 代码检查

```bash
# ESLint 检查
pnpm lint

# TypeScript 类型检查
pnpm typecheck
```

## 🎮 游戏玩法

### 控制方式

| 按键 | 功能 |
|------|------|
| ↑ ↓ ← → / WASD | 控制蛇的移动方向 |
| 空格 (SPACE) | 开始 / 暂停 / 继续 |
| R | 重新开始游戏 |
| P | 暂停切换 |

### 游戏规则

1. 使用方向键控制蛇移动
2. 吃掉红色食物，蛇会增长一节
3. 撞到墙壁或自身，游戏结束
4. 每吃一个食物得 10 分

## 🏗️ 架构设计

### 分层架构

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

### 设计原则

1. **单一职责**：每个类只负责一个功能领域
2. **依赖注入**：通过构造函数注入依赖，便于测试
3. **事件驱动**：游戏状态变化通过事件通知
4. **可测试性**：Core 层纯逻辑，与渲染无关，易于单元测试

## 📚 PRD 驱动开发流程

### 设计阶段（产品经理 Lisa）

产出：
- `docs/design/snake-game/README.md` - 设计文档
- `docs/prd/active/snake-game.md` - PRD 文档

### 规划阶段（架构师 Alex）

在对话中确认实施计划：

```
Phase 1: 核心游戏逻辑（2-3h）
- 搭建项目结构
- 实现 Snake 类
- 实现 Food 类
- 实现 Game 控制器

Phase 2: 渲染与输入（2h）
- 实现 CanvasRenderer
- 实现 KeyboardHandler
- 集成到 main.ts

Phase 3: 完善与测试（1-2h）
- 添加 UI（分数、游戏结束）
- 完善测试
- 代码审查
```

### 实现阶段（开发工程师 David）

产出：
- `src/core/*.ts` - 核心逻辑代码
- `src/renderer/*.ts` - 渲染代码
- `src/input/*.ts` - 输入处理代码

### 测试阶段（QA Emma）

验收标准：
- [ ] TypeScript 无编译错误
- [ ] 单元测试覆盖率 > 70%
- [ ] 游戏运行稳定在 60 FPS
- [ ] 代码通过 ESLint 检查

## 🧪 测试

### 测试策略

| 模块 | 测试文件 | 覆盖重点 |
|------|----------|----------|
| Snake | `Snake.test.ts` | 移动、转向、成长、碰撞检测 |
| Food | `Food.test.ts` | 生成位置、吃食物检测 |
| Grid | `Grid.test.ts` | 边界检查、坐标转换 |
| Game | `Game.test.ts` | 状态管理、事件系统 |
| KeyboardHandler | `KeyboardHandler.test.ts` | 按键映射、事件响应 |

### 运行测试

```bash
# 一次性运行
pnpm test

# 输出示例：
# ✓ tests/core/Snake.test.ts (15 tests)
# ✓ tests/core/Food.test.ts (6 tests)
# ✓ tests/core/Grid.test.ts (10 tests)
# ✓ tests/core/Game.test.ts (12 tests)
# ✓ tests/input/KeyboardHandler.test.ts (8 tests)
# 
# Test Files  5 passed (5)
#      Tests  51 passed (51)
```

## 🔧 开发指南

### 添加新功能

1. **修改设计文档**（如果需要架构变更）
2. **更新 PRD** 添加新功能的验收标准
3. **在 Core 层实现逻辑**（`src/core/`）
4. **添加单元测试**（`tests/core/`）
5. **在 Renderer 添加渲染**（`src/renderer/`）
6. **更新 Input 处理**（如需要新控制）

### 代码规范

- 使用 **PascalCase** 类名（`Snake`, `GameController`）
- 使用 **camelCase** 方法和变量
- 所有类方法必须有返回类型注解
- 复杂逻辑必须有注释说明 "Why"

## 📄 文档索引

| 文档 | 路径 | 说明 |
|------|------|------|
| 设计文档 | `docs/design/snake-game/README.md` | 系统架构、技术栈、数据模型 |
| PRD | `docs/prd/active/snake-game.md` | 功能范围、验收标准、风险分析 |
| 项目配置 | `config/PROJECT.md` | 验证命令、技术栈详情 |

## 📝 版本历史

| 版本 | 日期 | 变更 |
|------|------|------|
| v0.1 | 2026-04-29 | MVP 版本：基础贪吃蛇玩法 |

## 🏆 后续计划

- [ ] v0.2：计分板、最高分记录
- [ ] v0.3：音效、动画效果
- [ ] v0.4：移动端触摸控制

## 📜 许可证

MIT License - 参考 `prd-kit` 主项目许可证

---

**PRD 工具包示例** | [查看主项目](https://github.com/your-org/prd-kit)
