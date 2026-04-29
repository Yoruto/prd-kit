# 项目配置：Snake Game（贪吃蛇）

## 项目信息

| 项 | 值 |
|---|---|
| 项目名称 | Snake Game（贪吃蛇） |
| 技术栈 | TypeScript + Vite + HTML5 Canvas |
| 项目类型 | 游戏示例 / 教育项目 |
| 主要用途 | 展示 PRD 驱动开发流程 |

## PRD 根路径

- 活跃 PRD：`docs/prd/active/`
- 归档 PRD：`docs/prd/archived/`
- PRD 模板：`templates/prd/feature-template.md`

## 验证命令

| 命令 | 用途 |
|------|------|
| `pnpm install` | 安装依赖 |
| `pnpm dev` | 启动开发服务器 |
| `pnpm build` | 生产构建 |
| `pnpm test` | 运行单元测试 |
| `pnpm test:coverage` | 运行测试并生成覆盖率报告 |
| `pnpm lint` | 运行 ESLint 检查 |
| `pnpm typecheck` | 运行 TypeScript 类型检查 |

## 技术栈详情

| 层级 | 技术 | 版本要求 |
|------|------|----------|
| 语言 | TypeScript | 5.3+ |
| 运行时 | Node.js | 18+ |
| 包管理器 | pnpm | 8+ |
| 构建工具 | Vite | 5.0+ |
| 测试框架 | Vitest | 1.0+ |
| 代码检查 | ESLint | 8+ |

## 目录结构约定

```
src/
├── core/           # 游戏核心逻辑（纯逻辑，可测试）
├── renderer/       # 渲染层
├── input/          # 输入处理
├── types/          # 共享类型定义
└── main.ts         # 应用入口
```

## 命名规范

- 类名：PascalCase（如 `Snake`, `GameController`）
- 接口名：PascalCase + I 前缀（如 `IRenderable`）
- 文件名：PascalCase（与类名一致）
- 测试文件：`{name}.test.ts`

## 补充链接

- 设计文档：`docs/design/snake-game/README.md`
- 示例说明：`examples/snake-game/README.md`
- PRD 模板：`templates/prd/feature-template.md`
