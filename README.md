<p align="center">
  <a href="https://storybook.js.org/?ref=readme">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./media/logo-default-dark.svg">
      <img src="./media/logo-default-light.svg" alt="Storybook" width="400" />
    </picture>
  </a>
</p>

<p align="center">构建、测试并记录组件</p>

<br/>

<p align="center">
  <a href="https://github.com/storybookjs/storybook/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/storybookjs/storybook.svg?color=2A0481" alt="许可证" />
  </a>
  <a href="https://www.npmjs.com/package/storybook">
    <img src="https://img.shields.io/npm/dw/storybook?style=flat&logo=npm&color=CB3837" alt="每周 npm 下载量" />
  </a>
  <img src="https://img.shields.io/github/stars/storybookjs/storybook?style=flat&logo=github&color=181717" alt="" />
  <a href="https://discord.gg/storybook">
    <img src="https://img.shields.io/badge/discord-join-7289DA.svg?logo=discord&longCache=true&style=fla&logoColor=white" alt="加入 Discord" />
  </a>
  <a href="https://storybook.js.org/community/?ref=readme">
    <img src="https://img.shields.io/badge/community-join-FF4785.svg?logo=storybook&logoColor=white" alt="Storybook 社区" />
  </a>
  <a href="https://bsky.app/profile/storybook.js.org">
    <img src="https://img.shields.io/badge/bluesky-follow-1185FE?style=shield&logo=bluesky&longCache=true&style=flat&logoColor=white" alt="在 Bluesky 上关注 Storybook" />
  </a>
  <a href="https://x.com/intent/follow?screen_name=storybookjs">
    <img src="https://img.shields.io/badge/@storybookjs-follow-000?style=shield&logo=x&longCache=true&style=flat&logoColor=white" alt="在 X 上关注 Storybook" />
  </a>
</p>
<center>
  <img src="https://raw.githubusercontent.com/storybookjs/storybook/refs/heads/next/media/storybook-intro.gif" alt="Storybook 让你在隔离环境中构建 UI 组件与页面，把难以触达的边界情况写成故事，并用故事完成测试" width="100%" />
</center>

<p align="center">
Storybook 是一个用于隔离构建 UI 组件与页面的前端工坊。成千上万的团队用它进行 UI 开发、测试与文档记录。访问 <a href="https://storybook.js.org/?ref=readme">storybook.js.org</a> 了解更多！
</p>



## 目录

- 🚀 [快速开始](#快速开始)
- 🤖 [AI](#ai)
- 📒 [项目](#项目)
  - 🛠 [支持的框架](#支持的框架)
  - 🔗 [插件](#插件)
- 👥 [社区](#社区)
- 👏 [参与贡献](#参与贡献)
  - 👨‍💻 [开发脚本](#开发脚本)
  - 💸 [赞助商](#赞助商)
  - 💵 [支持者](#支持者)
- 🏅 [徽章与展示素材](#徽章与展示素材)
- 📝 [许可证](#许可证)

## 快速开始

在现有项目的根目录运行以下命令，即可安装并配置 Storybook：

```sh
npm create storybook@latest
```

也可以把这段提示词交给你的 Agent：

```text
用 npm create storybook@latest 为我配置 Storybook，并严格遵循它给出的提示
```

访问 [Storybook 官网](https://storybook.js.org/?ref=readme) 了解更多内容，或查看 [安装指南](https://storybook.js.org/docs/get-started/install?ref=readme) 了解其他包管理器与手动配置方式。

### 文档

完整文档见 [Storybook 文档站点](https://storybook.js.org/docs?ref=readme)。如果想循序渐进地学习 Storybook，可以跟随 [教程](https://storybook.js.org/tutorials/?ref=readme)。

### 示例

浏览 [Storybook Showcase](https://storybook.js.org/showcase?ref=readme)，看看领先团队如何用 Storybook 打磨产品。

也可以在 [storybook.new](https://storybook.new) 上快速创建一个 Stackblitz 示例项目。

## AI

Storybook 让 Agent 构建 UI 更快、更好、更省。你的 Agent 会复用已有组件，为新建的组件补写故事，通过运行故事测试来验证工作，并给出可视化审查帮助你确认结果。

### 技能与命令行工具

在项目根目录运行以下命令，安装 Storybook 技能：

```sh
npx storybook automigrate skills
```

技能是存放在你代码库中的简短指令文件，用来告诉 Agent 在 UI 变更的每个步骤该做什么。大多数 AI Agent 都支持技能：它先读取技能文件，学会如何与 Storybook 协作，然后调用 `storybook tools` 命令完成工作：

| 命令                              | 用途                                             |
| --------------------------------- | ------------------------------------------------ |
| `storybook tools docs list`       | 列出所有组件与文档条目                           |
| `storybook tools docs show`       | 展示组件的 props 与用法示例                      |
| `storybook tools stories changed` | 列出新增、修改或受未提交变更影响的故事           |
| `storybook tools test run`        | 运行故事测试；已配置时可同时执行可访问性检查     |
| `storybook tools review create`   | 发布本次变更所影响故事的可视化审查               |

从 [接入你的 Agent](https://storybook.js.org/docs/ai/connect?ref=readme) 开始，全部工具的选项见 [CLI 选项](https://storybook.js.org/docs/api/cli-options?ref=readme#tools)。如果你希望 Agent 通过 MCP 工具而不是 CLI 命令调用 Storybook，[MCP 插件](https://github.com/storybookjs/storybook/tree/next/code/addons/mcp/) 会从本地开发服务器提供同样的工具。

这些能力支持 React、Next、TanStack、Vue、Angular、Svelte、Web Components 以及多个社区框架，详见 [支持的框架](https://storybook.js.org/docs/ai/connect?ref=readme#supported-frameworks)。

### 已发布的 Storybook

使用 [Chromatic 发布 Storybook](https://storybook.js.org/docs/sharing/publish-storybook?ref=readme#publish-storybook-with-chromatic) 时，Chromatic 还会同时发布它的 MCP 服务器，地址为已发布 Storybook 的 URL 后追加 `/mcp`：

```
https://<branch>--<app-id>.chromatic.com/mcp
```

连接到该 MCP 服务器的 Agent 无需运行 Storybook，就能查询你的组件、props 与用法示例。这样，使用你的设计系统构建产品的团队可以直接在自己的代码库中复用这些组件。Chromatic 的 MCP 托管完全免费，详情见 [使用已发布的 Storybook](https://storybook.js.org/docs/ai/published-storybook?ref=readme) 与 [Chromatic 配置指南](https://chromatic.com/docs/storybook-mcp/)。

## 项目

### 支持的框架

| 框架                                                        | 版本                                                                                                                                                                               | 下载量                                                                                                                                                     |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [React](https://github.com/storybookjs/storybook/tree/next/code/frameworks/react-vite)                     | [![](https://img.shields.io/npm/v/@storybook/react-vite/latest?style=flat-square&color=blue&label)](https://www.npmjs.com/package/@storybook/react-vite)                            | [![React](https://img.shields.io/npm/dm/@storybook/react-vite?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/frameworks/react-vite)                                 |
| [Next.js](https://github.com/storybookjs/storybook/tree/next/code/frameworks/nextjs-vite)                  | [![](https://img.shields.io/npm/v/@storybook/nextjs-vite/latest?style=flat-square&color=blue&label)](https://www.npmjs.com/package/@storybook/nextjs-vite)                          | [![Next.js](https://img.shields.io/npm/dm/@storybook/nextjs-vite?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/frameworks/nextjs-vite)                             |
| [TanStack React](https://github.com/storybookjs/storybook/tree/next/code/frameworks/tanstack-react)        | [![](https://img.shields.io/npm/v/@storybook/tanstack-react/latest?style=flat-square&color=blue&label)](https://www.npmjs.com/package/@storybook/tanstack-react)                    | [![TanStack React](https://img.shields.io/npm/dm/@storybook/tanstack-react?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/frameworks/tanstack-react)                |
| [React Native Web](https://github.com/storybookjs/storybook/tree/next/code/frameworks/react-native-web-vite) | [![](https://img.shields.io/npm/v/@storybook/react-native-web-vite/latest?style=flat-square&color=blue&label)](https://www.npmjs.com/package/@storybook/react-native-web-vite)    | [![React Native Web](https://img.shields.io/npm/dm/@storybook/react-native-web-vite?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/frameworks/react-native-web-vite) |
| [React Native](https://github.com/storybookjs/react-native) | [![](https://img.shields.io/npm/v/@storybook/react-native/latest?style=flat-square&color=blue&label)](https://www.npmjs.com/package/@storybook/react-native)                      | [![React Native](https://img.shields.io/npm/dm/@storybook/react-native?style=flat-square&color=eee)](https://github.com/storybookjs/react-native)           |
| [Vue 3](https://github.com/storybookjs/storybook/tree/next/code/frameworks/vue3-vite)                      | [![](https://img.shields.io/npm/v/@storybook/vue3-vite/latest?style=flat-square&color=blue&label)](https://www.npmjs.com/package/@storybook/vue3-vite)                              | [![Vue 3](https://img.shields.io/npm/dm/@storybook/vue3-vite?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/frameworks/vue3-vite)                                   |
| [Angular](https://github.com/storybookjs/storybook/tree/next/code/frameworks/angular-vite)                 | [![](https://img.shields.io/npm/v/@storybook/angular-vite/latest?style=flat-square&color=blue&label)](https://www.npmjs.com/package/@storybook/angular-vite)                        | [![Angular](https://img.shields.io/npm/dm/@storybook/angular-vite?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/frameworks/angular-vite)                           |
| [SvelteKit](https://github.com/storybookjs/storybook/tree/next/code/frameworks/sveltekit)                  | [![](https://img.shields.io/npm/v/@storybook/sveltekit/latest?style=flat-square&color=blue&label)](https://www.npmjs.com/package/@storybook/sveltekit)                              | [![SvelteKit](https://img.shields.io/npm/dm/@storybook/sveltekit?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/frameworks/sveltekit)                               |
| [Svelte](https://github.com/storybookjs/storybook/tree/next/code/frameworks/svelte-vite)                   | [![](https://img.shields.io/npm/v/@storybook/svelte-vite/latest?style=flat-square&color=blue&label)](https://www.npmjs.com/package/@storybook/svelte-vite)                          | [![Svelte](https://img.shields.io/npm/dm/@storybook/svelte-vite?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/frameworks/svelte-vite)                              |
| [Web components](https://github.com/storybookjs/storybook/tree/next/code/frameworks/web-components-vite)   | [![](https://img.shields.io/npm/v/@storybook/web-components-vite/latest?style=flat-square&color=blue&label)](https://www.npmjs.com/package/@storybook/web-components-vite)          | [![Web components](https://img.shields.io/npm/dm/@storybook/web-components-vite?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/frameworks/web-components-vite)      |
| [Preact](https://github.com/storybookjs/storybook/tree/next/code/frameworks/preact-vite)                   | [![](https://img.shields.io/npm/v/@storybook/preact-vite/latest?style=flat-square&color=blue&label)](https://www.npmjs.com/package/@storybook/preact-vite)                          | [![Preact](https://img.shields.io/npm/dm/@storybook/preact-vite?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/frameworks/preact-vite)                              |
| [HTML](https://github.com/storybookjs/storybook/tree/next/code/frameworks/html-vite)                       | [![](https://img.shields.io/npm/v/@storybook/html-vite/latest?style=flat-square&color=blue&label)](https://www.npmjs.com/package/@storybook/html-vite)                              | [![HTML](https://img.shields.io/npm/dm/@storybook/html-vite?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/frameworks/html-vite)                                    |

社区还为其他类库维护了对应框架，包括：

| 社区框架                                                  | 版本                                                                                                                                                                       | 下载量                                                                                                                                             |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Astro](https://storybook-astro.org)                      | [![](https://img.shields.io/npm/v/@storybook-astro/framework/latest?style=flat-square&color=blue&label)](https://www.npmjs.com/package/@storybook-astro/framework)          | [![Astro](https://img.shields.io/npm/dm/@storybook-astro/framework?style=flat-square&color=eee)](https://storybook-astro.org)                       |
| [Nuxt](https://storybook.nuxtjs.org)                      | [![](https://img.shields.io/npm/v/@storybook-vue/nuxt/latest?style=flat-square&color=blue&label)](https://www.npmjs.com/package/@storybook-vue/nuxt)                         | [![Nuxt](https://img.shields.io/npm/dm/@storybook-vue/nuxt?style=flat-square&color=eee)](https://storybook.nuxtjs.org)                             |
| [SolidJS](https://github.com/solidjs-community/storybook) | [![](https://img.shields.io/npm/v/storybook-solidjs-vite/latest?style=flat-square&color=blue&label)](https://www.npmjs.com/package/storybook-solidjs-vite)                  | [![SolidJS](https://img.shields.io/npm/dm/storybook-solidjs-vite?style=flat-square&color=eee)](https://github.com/solidjs-community/storybook)      |

各框架的环境要求与接入步骤见 [框架文档](https://storybook.js.org/docs/get-started/frameworks?ref=readme)。

### 插件

[插件（Addons）](https://storybook.js.org/docs/configure/user-interface/storybook-addons?ref=readme) 为 Storybook 扩展组件设计、文档、测试、交互等功能。使用 `npx storybook add <package>` 即可添加到项目。

| 插件                                                                  | 功能描述                                                     | 下载量                                                                                                                                                              |
| --------------------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [docs](https://github.com/storybookjs/storybook/tree/next/code/addons/docs/)                                         | 为组件添加高质量文档                                         | [![docs](https://img.shields.io/npm/dm/@storybook/addon-docs?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/addons/docs/)                                                   |
| [a11y](https://github.com/storybookjs/storybook/tree/next/code/addons/a11y/)                                         | 测试组件是否具备可访问性                                     | [![a11y](https://img.shields.io/npm/dm/@storybook/addon-a11y?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/addons/a11y/)                                                   |
| [links](https://github.com/storybookjs/storybook/tree/next/code/addons/links/)                                       | 在故事之间创建链接                                           | [![links](https://img.shields.io/npm/dm/@storybook/addon-links?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/addons/links/)                                                |
| [vitest](https://github.com/storybookjs/storybook/tree/next/code/addons/vitest/)                                     | 在 Vitest 浏览器模式下把故事当作测试运行                     | [![vitest](https://img.shields.io/npm/dm/@storybook/addon-vitest?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/addons/vitest/)                                             |
| [visual tests](https://github.com/chromaui/addon-visual-tests)        | 使用 Chromatic 捕获故事中意外的视觉变化                      | [![visual tests](https://img.shields.io/npm/dm/@chromatic-com/storybook?style=flat-square&color=eee)](https://github.com/chromaui/addon-visual-tests)               |
| [themes](https://github.com/storybookjs/storybook/tree/next/code/addons/themes/)                                     | 从工具栏切换组件库主题                                       | [![themes](https://img.shields.io/npm/dm/@storybook/addon-themes?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/addons/themes/)                                              |
| [msw](https://github.com/mswjs/msw-storybook-addon)                   | 使用 Mock Service Worker 在故事中模拟 API 请求               | [![msw](https://img.shields.io/npm/dm/msw-storybook-addon?style=flat-square&color=eee)](https://github.com/mswjs/msw-storybook-addon)                               |
| [mcp](https://github.com/storybookjs/storybook/tree/next/code/addons/mcp/)                                           | 在本地 Storybook 中运行 MCP 服务器                           | [![mcp](https://img.shields.io/npm/dm/@storybook/addon-mcp?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/addons/mcp/)                                                       |
| [designs](https://github.com/storybookjs/addon-designs)               | 在故事旁嵌入 Figma 文件及其他设计预览                        | [![designs](https://img.shields.io/npm/dm/@storybook/addon-designs?style=flat-square&color=eee)](https://github.com/storybookjs/addon-designs)                      |
| [pseudo-states](https://github.com/storybookjs/storybook/tree/next/code/addons/pseudo-states/)                       | 切换组件上的 `:hover`、`:focus` 等 CSS 伪状态                | [![pseudo-states](https://img.shields.io/npm/dm/storybook-addon-pseudo-states?style=flat-square&color=eee)](https://github.com/storybookjs/storybook/tree/next/code/addons/pseudo-states/)                          |
| [dark-mode](https://github.com/hipstersmoothie/storybook-dark-mode)   | 在 Storybook 中切换浅色与深色模式                            | [![dark-mode](https://img.shields.io/npm/dm/storybook-dark-mode?style=flat-square&color=eee)](https://github.com/hipstersmoothie/storybook-dark-mode)               |
| [tag-badges](https://github.com/Sidnioulz/storybook-addon-tag-badges) | 在侧边栏与工具栏中将故事标签显示为徽章                       | [![tag-badges](https://img.shields.io/npm/dm/storybook-addon-tag-badges?style=flat-square&color=eee)](https://github.com/Sidnioulz/storybook-addon-tag-badges)       |

更多插件见 [插件目录](https://storybook.js.org/addons?ref=readme)，兼容性见 [插件与框架支持对照表](https://storybook.js.org/docs/configure/integration/frameworks-feature-support?ref=readme)。

## 社区

- 在 [项目的 GitHub Discussions](https://github.com/storybookjs/storybook/discussions/new?category=help) 寻求帮助
- 在 [Bluesky](https://bsky.app/profile/storybook.js.org) 关注动态
- 阅读 [storybook.js.org](https://storybook.js.org/blog/?ref=readme) 与 [Medium](https://medium.com/storybookjs) 上的博客
- 加入 [Discord](https://discord.gg/storybook) 交流
- 在 [YouTube](https://www.youtube.com/channel/UCr7Quur3eIyA_oe8FNYexfg) 观看视频与直播

## 参与贡献

欢迎随时为 Storybook 贡献代码！📥 提交 Pull Request、🌟 点亮 Star、🕵🏿 提供 Issue 复现，都是对我们莫大的帮助。

阅读 [贡献指南](https://github.com/storybookjs/storybook/blob/next/CONTRIBUTING.md) 开始上手，或来 [Discord](https://discord.gg/storybook) 找我们，我们会耐心指导。每周一欧洲中部时间 15:00，我们在 Discord 设有贡献者答疑时间。

想从第一个 Issue 开始？

- 当我们认为某个 Issue 适合刚接触代码库或开源社区的人时，会打上 [![Good First Issue](https://img.shields.io/github/issues/storybookjs/storybook/good%20first%20issue.svg)](https://github.com/storybookjs/storybook/issues?q=is%3Aopen+is%3Aissue+label%3A%22good+first+issue%22) 标签
- [联系我们](https://discord.gg/storybook)，我们会帮你找到适合你技能与学习兴趣的任务

### 开发脚本

Storybook 采用 monorepo 组织，常用脚本包括：

#### `pnpm install`

> 安装依赖

#### `pnpm task`

> 编译代码库、运行测试、创建沙箱环境等

#### `pnpm storybook:ui`

> 使用 Storybook 自身的 UI 组件运行它的 Storybook

- `pnpm task compile` - 构建整个 monorepo，在使用 `--watch` 之前需要先执行一次
- `pnpm --dir code build --watch storybook` - 在后台监听改动并重新构建 Storybook 核心包
- `pnpm storybook:ui` - 打开 Storybook，并检测构建脚本产生的文件变更

#### `pnpm lint`

> 以布尔结果检查代码是否符合 lint 规则，使用 oxlint

- `pnpm --dir code lint:js:cmd <file> --fix` - 对单个文件执行 lint（路径相对于 `code/`）并自动修复
- `pnpm fmt:check` - 检查格式，使用 oxfmt
- `pnpm fmt:write` - 自动修复格式

#### `pnpm test`

> 以布尔结果检查单元测试是否全部通过，使用 Vitest

- `pnpm test:watch` - 以监听模式运行单元测试
- `pnpm storybook:vitest` - 通过 [Vitest 插件](https://github.com/storybookjs/storybook/tree/next/code/addons/vitest/) 以监听模式将 Storybook 自身 UI 的故事当作测试运行

### 赞助商

成为赞助商，即可在 GitHub 的 README 中展示你的 Logo 与网站地址。[成为赞助商](https://opencollective.com/storybook#sponsor)。

<a href="https://opencollective.com/storybook/tiers/sponsors/0/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/0/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/1/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/1/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/2/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/2/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/3/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/3/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/4/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/4/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/5/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/5/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/6/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/6/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/7/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/7/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/8/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/8/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/9/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/9/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/10/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/10/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/11/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/11/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/12/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/12/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/13/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/13/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/14/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/14/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/15/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/15/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/16/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/16/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/17/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/17/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/18/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/18/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/19/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/19/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/20/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/20/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/21/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/21/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/22/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/22/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/23/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/23/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/24/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/24/avatar.svg?requireActive=true"></a>
<a href="https://opencollective.com/storybook/tiers/sponsors/25/website?requireActive=true" target="_blank"><img src="https://opencollective.com/storybook/tiers/sponsors/25/avatar.svg?requireActive=true"></a>

### 支持者

通过定期捐赠支持我们与我们的工作。[成为支持者](https://opencollective.com/storybook#backer)。

<a href="https://opencollective.com/storybook"><img src="https://opencollective.com/storybook/tiers/backers.svg?limit=80&button=false&avatarHeight=46&width=750"></a>

## 徽章与展示素材

我们准备了徽章，可以链接到你在线发布的 Storybook 示例。

![Storybook](https://cdn.jsdelivr.net/gh/storybookjs/brand@main/badge/badge-storybook.svg)

```md
[![Storybook](https://cdn.jsdelivr.net/gh/storybookjs/brand@main/badge/badge-storybook.svg)](link to site)
```

如果你需要用于 Storybook 演示的素材，例如 Logo、视频以及我们使用的颜色，都可以在 [品牌资源库](https://github.com/storybookjs/brand) 中找到。

## 许可证

[MIT](https://github.com/storybookjs/storybook/blob/main/LICENSE)

— 完 —
