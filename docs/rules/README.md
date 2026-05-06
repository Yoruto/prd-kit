# 项目开发规则集

本目录包含项目全流程开发规范，适用于所有 IDE 和 CLI 环境。

## 规则文件清单

| 序号 | 文件 | 说明 | 适用场景 |
|------|------|------|----------|
| 00 | [workflow-rules.md](./00-workflow-rules.md) | 项目协作主流程 | 了解整体开发流程 |
| 10 | [design-rules.md](./10-design-rules.md) | 设计阶段规范 | 需求分析、PRD 编写 |
| 15 | [planning-rules.md](./15-planning-rules.md) | 规划阶段规范 | 技术方案制定、任务拆解 |
| 20 | [implementation-rules.md](./20-implementation-rules.md) | 实现阶段规范 | 编码开发 |
| 30 | [testing-rules.md](./30-testing-rules.md) | 测试阶段规范 | 测试策略、质量保障 |

## 四阶段模型

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  1. 设计阶段  │ → │  2. 规划阶段  │ → │  3. 实现阶段  │ → │  4. 测试阶段  │
│  10-design  │    │ 15-planning │    │ 20-impl     │    │ 30-testing  │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
      ↓                  ↓                  ↓                  ↓
   设计/PRD          实施计划            代码产出           测试通过
```

## 阶段流转标准

| 阶段 | 准入条件 | 准出标准 | 状态标记 |
|------|----------|----------|----------|
| 设计 | 项目启动 | 设计评审通过 | `design: stable` |
| 规划 | PRD active | 实施计划确认 | `plan: ready` |
| 实现 | plan: ready | 代码完成 + 自测通过 | `impl: done` |
| 测试 | impl: done | 所有测试通过 | `test: passed` |

## 使用建议

- **新成员入职**：先阅读 `00-workflow-rules.md` 了解整体流程
- **产品需求阶段**：参考 `10-design-rules.md` 编写 PRD
- **技术方案阶段**：参考 `15-planning-rules.md` 制定实施计划
- **开发编码阶段**：遵循 `20-implementation-rules.md` 的编码规范
- **测试阶段**：按照 `30-testing-rules.md` 执行质量保障
