# CommerceCopyFlow

**面向电商内容团队的 AI 文案生产工作流。**

CommerceCopyFlow 将商品知识、创作方向、文案方法论、质量审核、成品确认和团队经验沉淀组织成一套可复用的文件化工作流。它不是一组孤立提示词，也不依赖独立 SaaS、数据库或模型 API 服务。

[English](README.md) · [![代码：MPL-2.0](https://img.shields.io/badge/Code-MPL--2.0-blue.svg)](LICENSE) [![资料：CC BY 4.0](https://img.shields.io/badge/Docs-CC%20BY%204.0-blue.svg)](CONTENT-LICENSE) · [快速开始](docs/getting-started.md) · [系统架构](docs/architecture.md) · [工作流说明](docs/workflow.md)

![CommerceCopyFlow 项目封面](assets/cover.svg)


## 交互演示

在工作台选择样例商品、交付形式、创意方向及稿数，批量出稿后逐篇比较、校样、签批和导出 Markdown。可将写作结构存成方法，明确选择后在下一批复用。演示使用本地模板和示例规则，不调用实时模型，不替代人工事实与合规审核。

[**在线体验**](https://rizetngan.github.io/commerce-copyflow/) · [查看 Demo 源码](demo/index.html) · [稿纸编辑器旧版](demo/editor.html) · [Pages 部署状态](https://github.com/rizetngan/commerce-copyflow/actions/workflows/demo-pages.yml)

本地体验：下载仓库后直接用现代浏览器打开 `demo/index.html`。在线版本由 GitHub Actions 自动部署至 GitHub Pages。


## 为什么需要 CommerceCopyFlow？

普通 AI 文案流程往往从空白对话开始：商品资料反复粘贴、不同创作者的写法标准不一致、草稿散落在聊天记录中，有价值的改稿经验也很难沉淀。

CommerceCopyFlow 把这些环节组织成可持续运行的生产体系：

- **商品知识作为事实依据**：统一维护商品信息、目标人群、核心卖点、证据来源和表达边界。
- **标准化创作流程**：从需求 Brief、方向推荐到草稿、改稿、质检、确认和交付。
- **可复用的文案方法论**：区分短句字幕文案与常规口播/商品文案。
- **跨会话任务续接**：通过当前任务文件记录正在处理的草稿、版本和下一步。
- **团队知识持续进化**：个人方法论独立沉淀，经过审核后再升级为共享标准。
- **本地优先**：商品资料和内容文件保存在团队可控的工作区。

## 内容生产闭环

![CommerceCopyFlow 工作流](assets/workflow.svg)

1. 选择商品，明确目标人群、文案形式、数量和目标。
2. 读取已确认的商品标准文档和对应方法论。
3. 推荐创作方向，由使用者选择。
4. 生成并保存带版本号的 Markdown 草稿。
5. 检查商品事实、宣传主张、结构、可读性和平台要求。
6. 确认成品，按需导出 Word。
7. 将可复用经验记录到个人方法论；经过审核后再纳入团队标准。

## 核心能力

| 模块 | 能力 |
|---|---|
| 商品知识库 | 结构化记录商品事实、受众、卖点、证据和表达边界 |
| 创作 Brief | 统一收集目标、受众、痛点、角度、形式和行动引导 |
| AI 文案生产 | 短句字幕文案、常规口播及商品文案 |
| 改稿管理 | 版本化草稿与明确的修改要求 |
| 质量审核 | 商品事实、宣传主张、结构、可读性、知识产权与合规检查 |
| 任务续接 | 通过当前任务文件跨会话恢复进度 |
| 团队工作区 | 个人草稿、成品、方法论和归档分开管理 |
| 知识治理 | 个人经验经过审核后升级为公共方法论 |
| 辅助工具 | Markdown 导出 Word、流程图生成、工作区体检 |

## 快速开始

### 1. 获取项目

克隆仓库，或在 GitHub 使用 **Use this template** 创建自己的工作副本。

```bash
git clone https://github.com/rizetngan/commerce-copyflow.git
cd commerce-copyflow
```

### 2. 使用支持本地文件操作的 AI Agent 打开项目

项目的统一规则入口是 **AGENTS.md**。如果使用的 Agent 不会自动读取该文件，将其添加到该客户端的项目规则中。

### 3. 建立商品标准文档

复制 **templates/product-profile.md** 到 **knowledge/products/**，填写经过确认的商品信息。重要卖点和宣传主张必须有来源，不允许 AI 自行补造商品事实。

### 4. 建立个人工作区

复制 **workspace/_template/** 为 **workspace/<成员名>/**。个人草稿、成品和业务资料不要提交到公开仓库。

### 5. 开始创作

让 Agent 按 CommerceCopyFlow 工作流开始任务。它会收集缺失的必要信息，读取商品文档和方法论，推荐创作方向，生成草稿并记录当前任务。

## 使用 Agent 初始化

克隆仓库后，用具备本地文件读写能力的 AI Agent 打开项目目录，并交给它以下任务：

```text
请在当前项目目录初始化并运行 CommerceCopyFlow。

1. 先阅读 AGENTS.md、docs/getting-started.md、docs/workflow.md 和 docs/commands.md，再执行任何文件修改。
2. 检查当前工作区和 Git 状态，保留已有内容，不覆盖商品资料、草稿或成员工作区。
3. 如果是全新工作区，将 workspace/_template/ 复制为 workspace/<成员名>/，并说明草稿、成品、方法论和归档分别存放在哪里。
4. 根据我提供的资料建立商品标准文档。未经核实的信息留空或标记待核实，不得编造商品事实、规格、宣传主张或认证。
5. 在提交代码前，检查商品机密、客户信息、密钥和个人工作区是否已被 Git 忽略。
6. 只收集当前任务缺少的必要信息，然后按 /start 开始。保存带版本号的 Markdown 草稿；未经我确认，不要将草稿标记为最终成品。
7. 除非我需要导出 Word 或运行工作区体检，否则不要安装可选工具。
```

核心工作流只需要具备本地文件操作能力的 AI Agent。Python 工具为可选项，详见[快速开始](docs/getting-started.md)。

## 目录结构

- **AGENTS.md**：项目统一工作规则。
- **knowledge/**：共享商品知识、文案方法论和质检标准。
- **workflows/**：创作、改稿、质检和确认流程。
- **templates/**：商品、Brief、草稿、任务和方法论模板。
- **workspace/_template/**：创作者个人工作区模板。
- **admin/**：共享知识治理与提案审核。
- **tools/**：可选本地工具。
- **examples/**：明确标注为虚构的示例数据。
- **docs/**：安装、架构、流程、指令和团队管理说明。

## 可选工具

推荐 Python 3.10 或更高版本。

~~~powershell
python -m pip install -r requirements.txt
~~~

导出 Word：

~~~powershell
python tools/export_word.py path/to/final-copy.md
~~~

生成工作流图：

~~~powershell
python tools/generate_diagram.py
~~~

Windows 工作区体检：

~~~powershell
powershell -ExecutionPolicy Bypass -File tools/health_check.ps1
~~~

这些工具不是核心工作流的前置条件。项目本身以 Agent 项目规则和 Markdown 文件为基础。

## 设计原则

1. **事实先于说服**：商品宣传主张必须能追溯到已确认的信息来源。
2. **工作流优先于提示词集合**：提示词必须嵌入可重复执行的流程。
3. **先草稿、后成品**：草稿保留版本，成品需要明确确认。
4. **先个人沉淀、再共享升级**：个人偏好不会自动成为团队标准。
5. **合规而非绕审**：依据目标平台当前规则检查并删除或改写不合规表达，不尝试规避审核。
6. **默认轻量**：复用 AI Agent 本身的能力，不强制引入服务端、数据库或模型 API。

## 隐私与发布

仓库只提供模板和虚构示例。将项目用于真实业务或再次公开发布前，必须清理商品机密、客户信息、未公开营销计划、个人工作区、机器标识、密钥和生成的成品文件。

项目中的工作区规则属于 Agent 行为约束，**不等同于操作系统文件权限**。如果团队需要从技术上隔离成员资料，应使用文件系统 ACL 或独立仓库。

## 授权说明

第一方工具源代码、工作流定义、知识文件、模板、示例和工作区模板采用 [MPL-2.0](LICENSE)，对这些核心文件的修改在对外分发时继续遵循 MPL。`docs/` 与 README 中的原创说明文字和流程图采用 [CC BY 4.0](CONTENT-LICENSE)。项目封面美术、品牌标识和第三方材料不在该内容授权范围内。可选依赖的许可证见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。本次调整不追溯撤销此前依据 MIT 获得的授权。

## ?????

Agent ???????????????????`python tools/release_update.py --check`???????? `python tools/release_update.py --apply vX.Y.Z`??????????????????? Git ???????????????????????????????????????????????????????????? Agent ???
