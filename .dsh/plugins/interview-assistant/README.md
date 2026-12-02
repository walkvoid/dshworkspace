# 面试助手（Interview Assistant）

DSH 单 bundle 插件：左侧栏新增「面试助手」整页，右侧栏新增同名标签页。页内五个子标签按求职流程排布：

1. **简历准备** — 上传简历，按目标岗位定制与优化（已含「简历更新」功能）；
2. **知识回顾** — 按岗位或技术栈回顾知识点，查漏补缺；
3. **模拟面试** — AI 出题、追问并评估回答；
4. **简历投递** — 整理投递进度，记录岗位、渠道与状态；
5. **面试复盘** — 复盘每场面试，沉淀问题与改进点。

当前进度：页面框架、五个标签页、左侧栏入口、右侧栏标签与开始页卡片都已就位；
「简历准备」模块实现了**简历更新**（见下），其余四个模块暂为占位内容（标题 + 描述 +“开发中”状态）。

仓库：<https://github.com/walkvoid/dshworkspace>，本插件位于仓库的 `.dsh/plugins/interview-assistant/` 目录
（该目录即 bundle 根，包含 `package.json`）。

## 在另一台电脑安装

前提：那台机器已经装好 DeepSeek Harness，并且本仓库已克隆到本地（例如 `D:\dshworkspace`）。

```powershell
git clone https://github.com/walkvoid/dshworkspace.git D:\dshworkspace
```

然后在 DSH 里安装这个本地 bundle（两种方式任选）：

1. 让 DSH 里的 Agent 执行：`plugin_manager` → `install_bundle`，`target` 指到
   **`D:\dshworkspace\.dsh\plugins\interview-assistant`**（即本目录，包含 `package.json` 的那层）；
2. 或使用插件管理界面的「添加插件」，选择本目录安装。

安装返回 `application: applied` 后刷新 Web GUI。左侧栏出现「面试助手」，右侧栏开始页出现「面试助手」卡片。

**本插件自包含**：无第三方依赖、无构建步骤（不依赖 ECharts、不依赖 fin-data 等其他技能），
`client.js` 是直接手写的纯 JS，clone 后即可安装，换机无需先跑构建。

以后更新：在仓库根目录 `git pull` 之后重启 DSH（替换已安装包需要重新加载客户端 JS），再刷新页面。

## 使用

- **左侧栏（整页）**：点「面试助手」→ 中间列打开整页；页内五个子标签对应五大模块。
- **右侧栏（标签页）**：展开右侧栏 →「面试助手」卡片 → 紧凑版五标签页。
- 亮暗主题跟随宿主，颜色全部来自 `--dsw-alias-*` 主题 token，中英文文案随宿主语言切换。

## 简历更新（简历准备模块）

在「简历准备」标签里填写表单并提交，Agent 会在**主对话**里完成更新：

- **老简历**：上传文件（自动存到本插件的 `.data/uploads/`，git 忽略），或直接填简历文件路径；
- **目标公司名称**（必填）、**入职年限**、**需要更新的项目**、**项目文件夹地址**（每行一个）；
- **更新模式**：
  - **一次性**：信息一次给全，Agent 直接更新、期间不打扰；
  - **交互式**：Agent 边写边用 `ask_user_question` 向你要缺少的信息。

Agent 会读取老简历记住版式与措辞、扫描项目文件夹识别技术栈与你负责的模块，生成一个带
`-updated` 后缀的新简历（尽量保持原文件类型与格式），并在对话里说明改动依据与新文件路径。

技术链路：表单 → `POST /interview-assistant/resume-update`（Host 路由）→ 存简历 → 找到当前会话
Agent 并 `followup()` 唤醒它 → Agent 在对话里完成改写。表单只负责收集信息，AI 工作全部由 Agent 完成。

## 结构

| 文件 | 作用 |
| --- | --- |
| `index.js` | Host 半侧：`POST /interview-assistant/resume-update` 路由（存简历 → 定位 Agent → `followup()` 唤醒） |
| `client.js` | 浏览器半侧：注册标签类型、正文、标题、开始页卡片、左侧栏整页，以及简历更新表单 |
| `cordis.patch.yml` | 插入 Host 插件行 `interview-assistant` |
| `locale/*.json` | 插件管理中的显示标题与描述（`meta.title` / `meta.description`） |
| `icon.svg` | 插件图标 |
| `README.md` / `LICENSE` | 说明与 MIT 许可 |

每个模块的 UI 文案放在 `client.js` 顶部的 `zh` / `en` 字典里，按 `mod.<模块id>.*` 命名；
实现某个模块时，在 `MODULES` 列表里保留入口、把 `ModulePlaceholder` 换成该模块的真实视图即可。

## 许可

插件代码为 MIT（见 `LICENSE`）。图标为原创 SVG，可随仓库分发。
