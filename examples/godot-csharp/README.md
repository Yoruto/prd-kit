# Godot 4 + C# 示例 Stack Profile

本目录为 **PRD 工具包**的可选扩展，提供与 **Godot 4**、**C#**（.NET）相关的**架构**与**命名**约定，适用于星露谷式 2D 等游戏项目。

## 何时选用

- 目标仓库使用 Godot 4 + C#，并希望约定 **MVVM 倾向 UI、Command、ServiceLocator、事件** 等模式时，将本目录下两个文件复制到业务项目的 **`.cursor/rules/`**。

## 安装

1. 已按 [主 README](../../README.md) 安装 **核心**规则（`cursor/rules/` 中的 `00-prd-kit.mdc`、`prd-workflow.mdc` 等）。
2. 复制到目标仓库：
   - `framework.mdc`
   - `naming-conventions.mdc`
3. 在 `framework.mdc` 的代码示例中，将占位命名空间 **`YourGame`** 替换为你项目实际根命名空间。
4. 在 Composer 中实现功能时：**@** PRD、**@** `00-prd-kit.mdc`、**@** `prd-workflow.mdc`、**@** `framework.mdc`、**@** `naming-conventions.mdc`。
5. 在 `config/PROJECT.md` 中填写与你项目一致的 **验证命令**（例如 `dotnet test YourSolution.sln`）。

## 维护

本 profile 由 **prd-kit** 维护；业务项目内若做了定制，请自行记录与工具包差异，便于后续合并更新。
