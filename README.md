# PRD 工具包（prd-kit）

用于 **PRD 驱动**实现：在 Cursor 中通过项目规则 + PRD 文档拉齐范围；在其它 IDE 中通过 `ide/rule.md` + 同一份 PRD 工作。

**本目录可整包**复制为新 Git 仓库根，或只复制其中一部分到业务项目（不强制在这里执行 `git init`，由你自行发布到 GitHub 等）。

## 内容结构

| 路径 | 说明 |
|------|------|
| `config/PROJECT.md` | **项目模板**：PRD 根路径、验证命令、主栈、补充链接。复制到**业务项目根**的 `config/PROJECT.md` 并按项目填写。 |
| `cursor/rules/` | **核心规则**（与语言/框架解耦），复制到业务项目的 **`.cursor/rules/`**。 |
| `templates/prd/feature-template.md` | PRD 文档模板，可放入 `docs/prd/templates/`。 |
| `ide/rule.md` | 供 **非 Cursor** 的 IDE 与助手使用，与核心流程对齐。 |
| `examples/godot-csharp/` | **可选**的 Godot 4 + C# 架构与命名规范示例；**仅**在需要时与核心规则一起复制。 |

## 在 Cursor 中安装

1. 将 `cursor/rules/` 下所有 `.mdc` 复制到目标仓库的 **`.cursor/rules/`**。
2. 将 `config/PROJECT.md` 复制到目标仓库**根下** `config/PROJECT.md`（与模板合并或照抄后修改）。
3. 在业务仓库中按模板维护 PRD，默认约定 `docs/prd/active/*.md`（可改，但需**同步**改 `00-prd-kit.mdc` 描述、`prd-workflow.mdc` 的 `globs` 与 `config/PROJECT.md`）。
4. 若需 Godot C# 分层/命名，见 **`examples/godot-csharp/README.md`**，将其中的 mdc 一并复制到 `.cursor/rules/`。
5. 在 Composer 中实现时：**@** 当前 PRD、**@** `00-prd-kit.mdc`、**@** `prd-workflow.mdc`，按需 @ profile。

## 在非 Cursor 的 IDE 中

- 将 **`ide/rule.md`** 加入项目，或在对话中粘贴其中「实现步骤/不确定时/完成报告」段落。
- 与具体 **`docs/prd/.../功能.md`** 及 **`config/PROJECT.md`** 一起交给助手。

## 与业务仓库的两种关系

- **仅本工具包独立发布**：游戏/应用项目可保持自有 `.cursor/rules` 不变，只把本 `prd-kit` 作为**对外分发**。
- **以工具包为真源**：业务仓库中的规则可由本包定期同步，避免两套漂移（团队自行约定流程）。

## 安全

不要在本工具包内提交真实密钥。业务侧遵循各项目 `.env.example` 与内控要求。
