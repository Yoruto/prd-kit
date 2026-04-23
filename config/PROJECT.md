# 项目配置（PRD 工具包）

在业务仓库根目录保留一份 **`config/PROJECT.md`**（可与本工具包模板合并或单独维护），供人类与 AI 在实现前对齐。若与某份 PRD 冲突，**先澄清再动手**。

## PRD 目录

| 项 | 值（按项目修改） |
|----|------------------|
| PRD 根目录 | `docs/prd` |
| 进行中 | `docs/prd/active/` |
| 已完成归档 | `docs/prd/archive/` |
| 模板 | `docs/prd/templates/` 或本工具包 `templates/prd/` |

## 技术栈

| 项 | 值（按项目修改） |
|----|------------------|
| 主语言 / 框架 | 例：`TypeScript` + `Node`，或 `C#` + `Godot 4` |
| 可选 Stack Profile | 例：已复制 `prd-kit/examples/godot-csharp/*.mdc` 到 `.cursor/rules/` |

## 验证命令

有代码改动时执行（可多条，从项目中填写真实命令）：

```bash
# 例：单测
# pnpm test

# 例：类型检查
# pnpm exec tsc --noEmit
```

- **构建 / 单测 / Lint**：在上方列出团队约定的命令。  
- 无自动化验证时，写明「手动物理步骤」。

## 补充说明（可选）

- 架构主文档：`_在此填写项目内链接，如 `docs/architecture.md`_`
- 与 PRD 同级的约束：环境变量、发布流程等。

## 无 Stack Profile 时

若项目**未**引入任何 `examples/<stack>/` 的 profile，PRD 中必须**自带**：目录结构、模块边界、命名与验收方式；实现时以 PRD 与上表为准。
