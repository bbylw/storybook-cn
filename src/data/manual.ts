import type { DocSeed } from "./types";

export const manual: DocSeed[] = [
  {
    slug: "why",
    title: "为什么是 Storybook",
    latin: "WHY STORYBOOK",
    minutes: 4,
    lede: "界面越复杂，越难在真实应用里把某一个状态单独拎出来看。Storybook 把组件搬进隔离的工坊：每一次渲染都是一个可以被打开、讨论、测试和复用的故事。",
    blocks: [
      {
        t: "p",
        text: "现代前端由几十上百个组件构成，而组件的大部分麻烦都藏在边界里：空数据、加载中、超长文案、权限不足、出错重试。在完整应用里复现这些状态，往往需要登录、点进页面、手工造数据；在工坊里，它们各有一条 URL，随时可以摆到桌面上。",
      },
      { t: "h", text: "隔离，是为了看清" },
      {
        t: "p",
        text: "每个 story 都捕获组件在某个状态下的渲染结果：默认、悬停、加载中、空列表、校验失败、深色主题。开发者不再需要猜「那个按钮禁用时长什么样」，设计师也不必等联调结束才看到真实效果。",
      },
      {
        t: "list",
        items: [
          "**隔离开发**：组件在独立舞台里渲染，不依赖路由、登录态和后端接口。",
          "**边界状态**：默认、悬停、加载、空、错误、长文案，一条 story 对应一种。",
          "**协作语言**：评审时说「看 `Checkout/Empty`」比说「那个没数据的情况」准确得多。",
          "**自动产出**：同一批 story 同时长成文档、测试与机器可读的上下文。",
        ],
      },
      { t: "h", text: "一份资产，四种用途" },
      {
        t: "table",
        head: ["用途", "你得到什么", "背后的能力"],
        rows: [
          ["开发工作台", "独立舞台 + 实时调参面板", "Canvas、args、argTypes"],
          ["组件手册", "随代码更新的文档页", "AutoDocs、Doc Blocks、MDX"],
          ["测试用例", "每条 story 都能在浏览器里执行", "Vitest addon、play、a11y"],
          ["机器上下文", "Agent 查询组件 API 与示例", "官方 Skills、headless CLI、MCP"],
        ],
      },
      {
        t: "code",
        lang: "typescript",
        title: "Button.stories.ts",
        code: `import preview from "../.storybook/preview";
import { Button } from "./Button";

const meta = preview.meta({ component: Button });

export const Primary = meta.story({
  args: { label: "开始构建" },
});

export const Loading = meta.story({
  args: { label: "正在发布", loading: true },
});`,
      },
      { t: "h", text: "不接管你的代码" },
      {
        t: "p",
        text: "Storybook 不要求迁移框架，也不锁定 UI 写法：故事是标准的 ES Module（CSF），文档是可选的 MDX，渲染的始终是你自己的组件。哪怕某天不再使用，删掉 `.storybook` 目录即可，业务代码一行不用改。",
      },
      {
        t: "note",
        title: "从 2016 到现在",
        text: "Storybook 自 2016 年开源，如今是使用最广的 UI 组件工坊之一，覆盖 React、Vue、Angular、Svelte、Web Components 与 React Native。v11.1 把它定义为「人机共用的 UI 工坊」：界面给人看，headless 工具与技能给 coding agent 用。",
      },
    ],
  },
  {
    slug: "install",
    title: "安装与项目要求",
    latin: "INSTALL",
    minutes: 5,
    lede: "一条命令识别项目框架，生成配置与示例故事；不满足版本要求时，CLI 会提前拦下并说明原因。",
    blocks: [
      {
        t: "p",
        text: "在已有项目根目录运行初始化命令。Storybook 会读取 `package.json`、构建器配置与框架版本，自动选择匹配的 framework 包并生成示例。",
      },
      {
        t: "tabs",
        tabs: [
          { label: "npm", lang: "shell", code: "npm create storybook@latest" },
          {
            label: "pnpm",
            lang: "shell",
            code: "pnpm --allow-build=esbuild create storybook@latest",
          },
          { label: "yarn", lang: "shell", code: "yarn create storybook@latest" },
        ],
      },
      { t: "h", text: "环境要求" },
      {
        t: "table",
        head: ["工具 / 框架", "最低版本"],
        rows: [
          ["Node.js", "22.12+"],
          ["TypeScript", "5.9+"],
          ["Vite", "6.3+"],
          ["Vitest", "4+"],
          ["React", "18+"],
          ["Vue", "3+"],
          ["Angular", "21+"],
          ["Svelte / SvelteKit", "Svelte 5+ / SvelteKit 3+"],
          ["Next.js", "15+"],
          ["Webpack", "5.101+"],
          ["浏览器", "Chrome 147+、Edge 150+、Firefox 152+、Safari 26.5+"],
        ],
      },
      {
        t: "p",
        text: "这些门槛来自 Storybook 11 的升级说明。如果项目暂时无法升级，可以留在 Storybook 10.6.x，等依赖就绪后再迁移。",
      },
      { t: "h", text: "初始化之后发生了什么" },
      {
        t: "list",
        items: [
          "`.storybook/main.ts` 声明框架、故事匹配路径与 addons。",
          "`.storybook/preview.ts` 用 `definePreview` 描述全局参数与装饰器。",
          "生成一组示例组件与故事，方便确认工坊能跑起来。",
          "默认安装四个官方 Agent skills，并在 `AGENTS.md` 写入带标记的工作流段落。",
        ],
      },
      {
        t: "code",
        lang: "typescript",
        title: ".storybook/main.ts",
        code: `import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
});`,
      },
      {
        t: "note",
        title: "包管理器的延迟发布",
        text: "pnpm 11+ 与 Yarn 4.15+ 默认会等待新版本发布约一天。初始化或升级时 CLI 会提示把 Storybook 相关包加入 `minimumReleaseAgeExclude`，在 CI 中会自动执行这一步。",
      },
      { t: "h", text: "从 v10 升级" },
      {
        t: "tabs",
        tabs: [
          { label: "npm", lang: "shell", code: "npx storybook@latest upgrade" },
          {
            label: "pnpm",
            lang: "shell",
            code: "pnpm --allow-build=esbuild dlx storybook@latest upgrade",
          },
          { label: "yarn", lang: "shell", code: "yarn dlx storybook@latest upgrade" },
        ],
      },
      {
        t: "p",
        text: "升级命令会依次运行 automigrate：把 CSF 改写成工厂 API、升级故事导入路径、迁移 Next.js 到 Vite、调整 a11y 与 Vitest 配置等。大多数改动自动完成，结束时列出需要手动处理的部分。",
      },
      {
        t: "note",
        title: "旧浏览器",
        text: "需要支持不满足 v11 要求的浏览器时，可以继续使用 v10，或构建 preview-only 版本（省略 manager 界面，只保留 iframe 预览）。",
      },
    ],
  },
  {
    slug: "story",
    title: "写下一个 Story",
    latin: "FIRST STORY",
    minutes: 5,
    lede: "一个故事，就是组件在某个状态下的快照。它比截图多出来的东西，是可以被点击、被改写、被测试。",
    blocks: [
      {
        t: "p",
        text: "初始化后的示例里，Button 通常已经带着几条故事。写一条新故事只需要两件事：告诉 Storybook 渲染哪个组件，然后传给它一组 `args`。",
      },
      {
        t: "code",
        lang: "typescript",
        title: "src/Button.stories.ts",
        code: `import preview from "../.storybook/preview";
import { Button } from "./Button";

const meta = preview.meta({
  component: Button,
});

export const Primary = meta.story({
  args: { label: "开始构建", variant: "solid" },
});

export const Secondary = meta.story({
  args: { label: "阅读文档", variant: "outline" },
});`,
      },
      {
        t: "p",
        text: "保存后，Storybook 会热更新：左侧出现 `Button / Primary`，右侧是渲染结果，下方 Controls 面板可以实时修改 `label` 与 `variant`。",
      },
      { t: "h", text: "一条故事包含什么" },
      {
        t: "table",
        head: ["字段", "作用", "示例"],
        rows: [
          ["args", "传给组件的输入，也是 Controls 的初始值", '`{ label: "开始构建" }`'],
          [
            "render",
            "自定义渲染函数，用于组合多个组件或注入布局",
            "`render: (args) => <Button {...args} />`",
          ],
          ["parameters", "故事级配置：背景、视口、文档行为等", '`{ layout: "centered" }`'],
          [
            "decorators",
            "包裹故事的容器或上下文提供者",
            "`(Story) => <ThemeProvider><Story /></ThemeProvider>`",
          ],
          ["play", "渲染后执行的交互脚本", "`async ({ canvas, userEvent }) => { ... }`"],
          ["tags", "内建标记，控制文档与测试行为", '`["autodocs"]`'],
        ],
      },
      { t: "h", text: "给故事起名" },
      {
        t: "p",
        text: "导出的标识符会转成「Start Case」作为显示名：`Primary` 显示为 Primary，`WithIcon` 显示为 With Icon。如果不想改变导出名，可以用 `name` 只改展示名。故事 ID 由组件与故事名决定，常被用于链接、测试和视觉回归，尽量保持稳定。",
      },
      { t: "h", text: "写完第一条之后" },
      {
        t: "list",
        ordered: true,
        items: [
          "补齐 Loading、Disabled、Error 等关键状态。",
          "把重复出现的参数抽到 `meta.args` 或共享常量里。",
          "给重要流程加上 `play` 函数，让交互成为可执行的剧本。",
          "在 Controls 面板调出满意的组合，点击「保存为新故事」写回文件。",
        ],
      },
      {
        t: "note",
        title: "就近放置",
        text: "推荐把 `Button.stories.ts` 放在 `Button.tsx` 旁边：组件与故事一起移动、一起评审、一起删除，不容易变成孤立的示例文件。",
      },
    ],
  },
  {
    slug: "csf",
    title: "Stories 与 CSF 4",
    latin: "COMPONENT STORY FORMAT",
    minutes: 8,
    lede: "CSF 4 用三个工厂函数串起整条类型链：definePreview 定义全局配置，preview.meta 声明组件与默认值，meta.story 写下一个状态。类型从头传到尾。",
    blocks: [
      {
        t: "p",
        text: "Component Story Format（CSF）是建立在 ES Module 上的故事规范。CSF 4 在 Storybook 11 中稳定：核心变化是从「手写类型断言」转向「工厂函数」，让类型、注解与 addons 配置沿着同一条链自动传递。",
      },
      {
        t: "code",
        lang: "typescript",
        title: ".storybook/preview.ts",
        code: `import { definePreview } from "@storybook/react-vite";
import addonA11y from "@storybook/addon-a11y";

export default definePreview({
  addons: [addonA11y()],
  parameters: {
    a11y: { test: "error" },
  },
});`,
      },
      {
        t: "code",
        lang: "typescript",
        title: "src/Button.stories.ts",
        code: `import preview from "../.storybook/preview";
import { Button } from "./Button";

const meta = preview.meta({
  component: Button,
  parameters: { layout: "centered" },
});

export const Primary = meta.story({
  args: { label: "开始构建", variant: "solid" },
});

export const Loading = meta.story({
  args: { label: "正在发布", loading: true },
});`,
      },
      { t: "h", text: "三个工厂，一条链" },
      {
        t: "table",
        head: ["调用", "所在文件", "负责什么"],
        rows: [
          [
            "definePreview",
            ".storybook/preview.ts",
            "全局注解：addons、parameters、decorators、globals",
          ],
          [
            "preview.meta",
            "*.stories.ts",
            "绑定 component，声明该组件共享的 args、parameters、decorators",
          ],
          ["meta.story", "*.stories.ts", "定义单条故事，覆盖 meta 层的注解"],
        ],
      },
      {
        t: "p",
        text: '因为 `meta` 由 `preview` 创建，它直接继承 preview 的配置与 addon 类型，不需要再写 `export default meta`。addon 注册的 parameter 类型也会被合并进来，例如 `a11y: { test: "error" }` 这样的配置能在编辑器里获得补全与检查。',
      },
      { t: "h", text: "注解的合并顺序" },
      {
        t: "p",
        text: "几乎每个注解都能写在 preview、meta、story 三层，后者覆盖或合并前者：story > meta > preview。`args` 逐层浅合并；`parameters` 逐层深合并；`decorators` 按从外到内的顺序组合。",
      },
      {
        t: "code",
        lang: "typescript",
        title: "共享默认值，再按故事覆盖",
        code: `const baseArgs = { variant: "solid", size: "md", loading: false };

const meta = preview.meta({ component: Button, args: baseArgs });

export const Primary = meta.story({ args: { label: "开始构建" } });
export const Secondary = meta.story({
  args: { variant: "outline", label: "阅读文档" },
});
export const Loading = meta.story({
  args: { loading: true, label: "正在发布" },
});`,
      },
      { t: "h", text: "新旧并存" },
      {
        t: "p",
        text: "CSF 4 可以逐个文件迁移，旧的 CSF 3 文件仍能运行，但同一个文件里不能混用两种格式。官方提供自动迁移命令：",
      },
      { t: "code", lang: "shell", code: "npx storybook automigrate csf-factories" },
      {
        t: "table",
        head: ["CSF 3", "CSF 4"],
        rows: [
          [
            "`const meta: Meta<Button> = {...}; export default meta;`",
            "`const meta = preview.meta({...});`",
          ],
          ["`type Story = StoryObj<Button>;`", "不再需要，类型由工厂推断"],
          [
            "`export const Primary: Story = { args: ... }`",
            "`export const Primary = meta.story({ args: ... })`",
          ],
          [
            "`.storybook/main.ts` 上的 `StorybookConfig` 注解",
            "`defineMain({...})`，从框架的 `/node` 入口导入",
          ],
        ],
      },
      {
        t: "note",
        title: "为什么值得迁移",
        text: "字面量不再需要 `as const`；addons 可以扩展注解类型；Agent 生成的代码更短，也更不容易写错。升级到 v11 时，迁移命令会默认询问是否转换。",
      },
    ],
  },
  {
    slug: "args",
    title: "Args、argTypes 与 Controls",
    latin: "ARGS & CONTROLS",
    minutes: 6,
    lede: "args 是组件的输入，也是故事的参数、Controls 面板的旋钮，以及测试里可以断言的事实。一处声明，三处生效。",
    blocks: [
      {
        t: "p",
        text: "在 story 里写下的 `args` 会成为组件的 props。Storybook 根据组件类型与 `argTypes` 推断该用哪种控件（文本、下拉、开关、颜色……），并生成 Controls 面板，让你不改代码就能试参数。",
      },
      {
        t: "code",
        lang: "typescript",
        title: "用 argTypes 约束控件",
        code: `const meta = preview.meta({
  component: Button,
  args: { variant: "solid", size: "md", loading: false },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["solid", "outline", "ghost"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    onClick: { action: "clicked" },
  },
});

export const Primary = meta.story({ args: { label: "开始构建" } });`,
      },
      { t: "h", text: "argTypes 能做什么" },
      {
        t: "table",
        head: ["配置", "作用"],
        rows: [
          ["control", "指定 Controls 面板使用的控件：select、inline-radio、boolean、color、date…"],
          ["options", "限定可选值，控件会变成下拉或单选组"],
          ["description", "补充属性说明，显示在 Controls 提示与文档表格中"],
          ["table", "控制属性在文档中的分组、默认值展示与可见性"],
          ["action", "把回调记录到 Actions 面板，便于观察事件触发"],
        ],
      },
      { t: "h", text: "全局 args 与 URL" },
      {
        t: "p",
        text: "写在 preview 的 `args` 对所有故事生效；URL 里也能用 `args` 查询参数预置参数，分享链接时非常方便：",
      },
      {
        t: "code",
        lang: "plaintext",
        title: "通过 URL 预置参数",
        code: "iframe.html?id=button--primary&args=loading:true;variant:outline",
      },
      {
        t: "p",
        text: "在 Controls 面板调出满意的参数组合后，可以用「保存为新故事」把差异写回故事文件，不必手动把值抄回代码。",
      },
      {
        t: "note",
        title: "参数不是越多越好",
        text: "把常用、重要的状态固化成具名故事，而不是让评审者每次手动勾选。Controls 适合探索，具名 story 适合沟通与回归。",
      },
    ],
  },
  {
    slug: "play",
    title: "Play 函数与交互",
    latin: "PLAY FUNCTION",
    minutes: 6,
    lede: "渲染完成只是开场。play 函数让你用 Testing Library 的查询与 userEvent，把一段真实交互写进故事里，并在 Interactions 面板逐步回看。",
    blocks: [
      {
        t: "p",
        text: "`play` 是故事对象上的一个注解，在故事渲染完成后执行。它接收 `canvas`、`userEvent`、`step` 等上下文，让你定位元素、模拟输入、断言结果——和写测试几乎一样，但直接挂在故事上，点开就能看到。",
      },
      {
        t: "code",
        lang: "typescript",
        title: "SignInForm.stories.ts",
        code: `import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { SignInForm } from "./SignInForm";

const meta = preview.meta({ component: SignInForm });

export const InvalidPassword = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText("邮箱"), "ada@studio.dev");
    await userEvent.type(canvas.getByLabelText("密码"), "wrong-password");
    await userEvent.click(canvas.getByRole("button", { name: "登录" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent(
      "密码不正确",
    );
  },
});`,
      },
      { t: "h", text: "canvas 与 screen" },
      {
        t: "p",
        text: "`canvas` 是限定在当前故事根节点内的 Testing Library 查询集，适合大多数场景；弹窗、Toast 等挂在根节点之外的元素，用从 `storybook/test` 引入的 `screen` 查询。",
      },
      { t: "h", text: "常用 userEvent 方法" },
      {
        t: "table",
        head: ["方法", "说明", "示例"],
        rows: [
          ["click", "点击元素", "`await userEvent.click(button)`"],
          ["type", "逐字输入文本", '`await userEvent.type(input, "hello")`'],
          ["clear", "清空输入框", "`await userEvent.clear(input)`"],
          ["selectOptions", "选择下拉项", '`await userEvent.selectOptions(select, "md")`'],
          ["tab / keyboard", "键盘导航与组合键", "`await userEvent.tab()`"],
          ["hover", "模拟悬停", "`await userEvent.hover(trigger)`"],
        ],
      },
      {
        t: "note",
        title: "记得 await",
        text: "所有 `userEvent` 调用都要 `await`，否则 Interactions 面板无法正确记录步骤，后面的断言也可能抢在界面更新前执行。",
      },
      { t: "h", text: "在文档页嵌入演示" },
      { t: "embed", variant: "play-stage" },
      {
        t: "p",
        text: "上面的表单就是一条带 `play` 的故事在真实浏览器里的行为。切换「正常路径 / 错误路径」会换一套断言；点重播，每一步都会在剧本面板留下状态。",
      },
      { t: "h", text: "在测试里复用" },
      {
        t: "p",
        text: "带 `play` 的故事会自动成为交互测试：Vitest addon 在浏览器里渲染故事并执行 `play`，失败时指出具体步骤与未满足的断言。你不需要为同一段交互再写一份测试文件。",
      },
    ],
  },
  {
    slug: "docs",
    title: "AutoDocs 与 Doc Blocks",
    latin: "AUTODOCS & DOC BLOCKS",
    minutes: 6,
    lede: "把故事写成文档，不需要再维护一份说明。AutoDocs 从 meta、args 与 argTypes 生成手册页，再用 Doc Blocks 与 MDX 把版面编排成你想要的样子。",
    blocks: [
      {
        t: "p",
        text: "给故事或 meta 加上 `autodocs` 标签，Storybook 会在侧边栏生成一条 Docs 条目：标题、描述、主故事画布、Controls 与 Args 表，以及其余故事的缩略卡片。",
      },
      {
        t: "code",
        lang: "typescript",
        title: "为组件启用 AutoDocs",
        code: `const meta = preview.meta({
  component: Button,
  tags: ["autodocs"],
});`,
      },
      {
        t: "p",
        text: "在 preview 的 `tags` 里写 `autodocs` 可以一次启用全部组件；在某条 story 上移除 `autodocs` 标签，则把该故事排除在文档页之外。",
      },
      { t: "h", text: "定制自动文档页" },
      {
        t: "p",
        text: "在 preview 里用 `docs.page` 替换默认模板，用 Doc Blocks 自由组合版面。例如只保留主故事、控件与其余故事：",
      },
      {
        t: "code",
        lang: "tsx",
        title: ".storybook/preview.tsx",
        code: `import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/react-vite";
import {
  Title,
  Subtitle,
  Description,
  Primary,
  Controls,
  Stories,
} from "@storybook/addon-docs/blocks";

export default definePreview({
  addons: [addonDocs()],
  parameters: {
    docs: {
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Primary />
          <Controls />
          <Stories />
        </>
      ),
    },
  },
});`,
      },
      { t: "h", text: "常用 Doc Blocks" },
      {
        t: "table",
        head: ["Block", "用途"],
        rows: [
          ["Title / Subtitle / Description", "标题、副标题与组件描述"],
          ["Primary", "渲染第一条故事，附带缩放与背景工具栏"],
          ["Controls", "当前故事的交互式参数表"],
          ["ArgTypes", "所有属性的类型与默认值表"],
          ["Stories", "其余故事的网格或列表"],
          ["Canvas", "在 MDX 中嵌入单个故事或任意 JSX"],
          ["Source", "展示故事源码，可切换显示或隐藏"],
        ],
      },
      { t: "h", text: "用 MDX 写自由版面" },
      {
        t: "p",
        text: "在组件旁新建 `Button.mdx`，用 `Meta` 绑定组件、用 `Canvas` 嵌入指定故事，然后像写文章一样补充设计说明、使用场景与注意事项：",
      },
      {
        t: "code",
        lang: "mdx",
        title: "src/Button.mdx",
        code: `import { Meta, Canvas } from "@storybook/addon-docs/blocks";
import * as ButtonStories from "./Button.stories";

<Meta of={ButtonStories} />

# Button 按钮

主要操作按钮，三种语气、三种尺寸。

<Canvas of={ButtonStories.Primary} />`,
      },
      {
        t: "note",
        title: "从控件到文档",
        text: "从 v11 起，Docs 页的 Code 面板默认开启，读者可以边看渲染结果边看源码；需要隐藏时可在故事的 `parameters` 里关闭 `docs.source.code`。",
      },
    ],
  },
  {
    slug: "test",
    title: "把 Story 当作测试",
    latin: "TESTING",
    minutes: 7,
    lede: "故事不只是给人看的示例，也是组件测试的现成测试用例。装上 Vitest addon，同一个故事在真实浏览器里跑渲染、交互与可访问性检查。",
    blocks: [
      {
        t: "p",
        text: "Storybook 的测试建立在故事上：每个 story 是一个测试用例，`play` 函数是测试步骤，`expect` 是断言。Storybook 11 的 `storybook/test` 基于 Vitest 5，测试在浏览器模式（Playwright Chromium）中运行。",
      },
      { t: "h", text: "安装 Vitest addon" },
      {
        t: "code",
        lang: "shell",
        code: "npx storybook add @storybook/addon-vitest",
      },
      {
        t: "p",
        text: "命令会安装插件、配置 Vitest 浏览器模式并提示安装 Playwright 浏览器。随后在 `package.json` 里加一个脚本，方便本地与 CI 运行：",
      },
      {
        t: "code",
        lang: "json",
        title: "package.json",
        code: `{
  "scripts": {
    "test-storybook": "vitest --project=storybook"
  }
}`,
      },
      {
        t: "p",
        text: "也可以在命令行里用 headless 工具执行同一批测试，或在 Storybook 界面的 Testing 小组件里运行、筛选失败项。",
      },
      {
        t: "code",
        lang: "shell",
        title: "只跑受影响的故事，并附带可访问性检查",
        code: "npx storybook tools test run --changed",
      },
      { t: "h", text: "四类测试，一次运行" },
      {
        t: "table",
        head: ["类型", "验证什么", "依赖"],
        rows: [
          ["渲染测试", "组件能否在每种 args 下无报错挂载", "Vitest addon"],
          ["交互测试", "play 中的点击、输入与断言是否通过", "play + userEvent"],
          ["可访问性测试", "axe-core 报告的违规项是否清零", "@storybook/addon-a11y"],
          ["视觉测试", "截图是否出现意外的像素变化", "Chromatic"],
        ],
      },
      { t: "h", text: "只跑受影响的故事" },
      {
        t: "p",
        text: "`npx storybook tools test run --changed` 会列出新增、修改或受未提交改动影响的故事；`--reporter verbose` 打印每个故事的耗时与 a11y 细节；加 `--json` 输出结构化结果供 CI 使用。",
      },
      { t: "h", text: "在 CI 里" },
      {
        t: "p",
        text: "在 CI 中安装 Playwright 浏览器并运行 `pnpm test-storybook`（或 `vitest run --project=storybook`）。失败时 Vitest 会给出故事路径与出错步骤；也可以开启 `storybookScript`，让 watch 模式自动打开对应的故事用于调试。",
      },
      {
        t: "note",
        title: "不要重复写 setup",
        text: "从 v11 起，story 测试不再需要在 `vitest.setup.ts` 里手动调用 `setProjectAnnotations`：插件会从 `.storybook/preview` 读取全局配置，避免测试与界面配置漂移。",
      },
    ],
  },
  {
    slug: "a11y",
    title: "可访问性与视觉回归",
    latin: "ACCESSIBILITY & VISUAL",
    minutes: 6,
    lede: "可访问性不该等到上线前才突击。把它挂到每个故事上，让对比度、角色、名称与键盘顺序在每次提交时自动接受检查。",
    blocks: [
      {
        t: "p",
        text: "官方 Accessibility addon 基于 Deque 的 axe-core，能自动发现大量常见 WCAG 问题：文本对比度不足、按钮缺少可读名称、标题层级混乱、表单缺少标签、ARIA 属性与角色不匹配等。",
      },
      { t: "code", lang: "shell", code: "npx storybook add @storybook/addon-a11y" },
      {
        t: "p",
        text: "安装后，每条故事打开时都会自动审计，结果按「违规 / 不完整 / 通过」展示在 Accessibility 面板；工具栏还能切换色盲与其他视觉模拟，检查信息是否只靠颜色传达。",
      },
      { t: "h", text: "让 a11y 失败拦住 CI" },
      {
        t: "p",
        text: "在 `.storybook/preview.ts` 把 a11y 的测试级别设为 error，Vitest 跑故事测试时就会把违规记为失败：",
      },
      {
        t: "code",
        lang: "typescript",
        title: ".storybook/preview.ts",
        code: `import { definePreview } from "@storybook/react-vite";
import addonA11y from "@storybook/addon-a11y";

export default definePreview({
  addons: [addonA11y()],
  parameters: {
    a11y: { test: "error" },
  },
});`,
      },
      { t: "h", text: "自动审计之外" },
      {
        t: "p",
        text: "自动化工具能发现相当一部分可访问性问题——axe-core 官方给出的数据是最多约 57% 的 WCAG 问题。剩下的部分仍需人检查：键盘能否走完流程、焦点顺序是否合理、读屏播报是否达意、动效是否尊重 `prefers-reduced-motion`。把这些写进故事的 `play` 或评审清单，逐条过一遍。",
      },
      { t: "h", text: "视觉回归" },
      {
        t: "p",
        text: "样式改动常常「看起来没问题」，直到某个边缘状态在另一台机器上错位。视觉测试会在云端浏览器里为每个故事截图，并与基线逐像素比对，只高亮发生变化的像素。",
      },
      {
        t: "list",
        items: [
          "在 Chromatic 中发布 Storybook 并建立基线。",
          "每次提交只比较受影响的 story，未被改动的故事通过 TurboSnap 跳过重新截图。",
          "在审阅界面接受或拒绝变化，基线随合并更新。",
        ],
      },
      {
        t: "note",
        title: "不做像素的奴隶",
        text: "字体渲染、抗锯齿与动画时间点会带来噪声。给动态内容固定种子、关闭无限动画，或者为故意变化的区域设置阈值，让视觉测试只报告真正需要人看的变化。",
      },
    ],
  },
  {
    slug: "skills",
    title: "四个 Agent Skills",
    latin: "AGENT SKILLS",
    minutes: 7,
    lede: "Storybook 11 把技能文件装进项目：Agent 读 AGENTS.md 知道何时调用，读技能知道如何查组件、写故事、跑测试、做审阅。",
    blocks: [
      {
        t: "p",
        text: "Skills 是放在版本库里的短指令文件（`.claude/skills/` 与 `.agents/skills/`），每条技能从你安装的 Storybook 里获取完整步骤，因此与框架和版本始终一致。初始化时默认安装；从 v10 升级时，skills 自动迁移会询问一次。",
      },
      { t: "code", lang: "shell", code: "npx storybook automigrate skills" },
      {
        t: "p",
        text: "同时还会生成 `skills-lock.json` 记录版本，并在 `AGENTS.md`（以及 Claude 的 `CLAUDE.md`）里写入一段带标记的 Storybook 工作流说明。升级 Storybook 时，这段说明会随之更新。",
      },
      { t: "h", text: "四个技能，各管一段" },
      {
        t: "table",
        head: ["技能", "触发时机", "做什么"],
        rows: [
          ["/component-docs", "写任何 UI 之前", "列出组件与文档，按 ID 查询 props、用法示例"],
          ["/write-stories", "创建或修改组件之后", "按当前版本最佳实践补齐状态与交互故事"],
          ["/test-stories", "写完故事之后", "运行 story 测试与可访问性检查，修复直至通过"],
          ["/ui-review", "用户可见改动完成后", "生成只包含受影响故事的审阅页，分组并摘要"],
        ],
      },
      { t: "h", text: "一条变更的完整旅程" },
      { t: "embed", variant: "agent-workflow" },
      {
        t: "p",
        text: "上面的四步就是 `AGENTS.md` 里写下的顺序：先查再写、写完即测、最后审阅。每个动作都落到具体的工具命令或故事文件上，Agent 不必猜，也不必把整间工坊塞进上下文。",
      },
      { t: "h", text: "安装与兼容" },
      {
        t: "list",
        items: [
          "初始化与升级都会自动安装；也可在 Claude Code 与 Codex 的官方插件市场中一次安装到所有项目。",
          "支持 React（react-vite、nextjs-vite、tanstack-react）、Vue 3、Angular 21、Svelte、Web Components，以及社区框架如 Astro。",
          "暂时用不上技能的框架（如 react-webpack5）仍会获得 AGENTS.md 段落，从而能运行测试步骤。",
        ],
      },
      {
        t: "note",
        title: "保留与停止",
        text: "AGENTS.md 段落由两行注释包裹：删掉标记即可保留你自己的改写；删掉整段则 Agent 不再自动遵循，只在你点名调用技能时执行。",
      },
    ],
  },
  {
    slug: "cli",
    title: "Headless CLI 与 MCP",
    latin: "HEADLESS TOOLS",
    minutes: 6,
    lede: "storybook tools 把 Storybook 变成一组可以组合的命令行工具：大多数操作不需要先启动界面，需要浏览器时才自动附着到开发服务器。",
    blocks: [
      {
        t: "p",
        text: "v11 新增的 `tools` 命令是官方技能背后的引擎，也可以直接写进脚本、CI 或你自己的技能里。所有工具都支持 `--json` 输出，并用统一的退出码表示成功或失败。",
      },
      {
        t: "code",
        lang: "shell",
        code: `npx storybook tools --help
npx storybook tools docs list
npx storybook tools docs show --id signinform
npx storybook tools stories changed
npx storybook tools test run --changed
npx storybook tools review create --changed`,
      },
      { t: "h", text: "命令速查" },
      {
        t: "table",
        head: ["命令", "作用", "运行方式"],
        rows: [
          ["docs list", "列出所有组件与文档条目及 ID", "本地，无需界面"],
          ["docs show", "查看单个组件的 props 与用法示例", "本地，无需界面"],
          ["stories changed", "列出新增、修改或受未提交改动影响的故事", "本地，无需界面"],
          ["test run", "运行故事测试与可访问性检查", "本地，Vitest 浏览器"],
          ["review create", "为受影响故事生成审阅页", "需要运行或自动启动 Storybook"],
        ],
      },
      { t: "h", text: "常用参数" },
      {
        t: "table",
        head: ["参数", "说明"],
        rows: [
          ["--cwd <path>", "指定目标 Storybook 所在项目目录，适合 monorepo"],
          ["-c, --config-dir <dir>", "指定配置目录（如 .storybook）"],
          ["-p, --port <number>", "直接指向正在运行的 Storybook 实例"],
          ["--json", "输出结构化 JSON，便于后续脚本处理"],
          ["-o, --output <path>", "把结果写入文件而不是标准输出"],
          ["--reporter <name>", "控制 test run 的报告详细程度（如 verbose）"],
        ],
      },
      { t: "h", text: "MCP 服务器：另一种接法" },
      {
        t: "p",
        text: "如果你更希望 Agent 通过 MCP 工具而不是命令行调用 Storybook，官方 `addon-mcp` 会在开发服务器里提供同样的能力。它需要 Storybook 正在运行；技能仍是本地默认方式，因为无需启动界面，也适合并行 git worktree 工作流。",
      },
      {
        t: "p",
        text: "通过 Chromatic 发布的 Storybook 会自动带上免费的 MCP 托管地址：`https://<branch>--<app-id>.chromatic.com/mcp`。Agent 不运行 Storybook 也能查询组件 API 与示例，适合团队把设计系统能力开放给其他项目。",
      },
      {
        t: "note",
        title: "从 MCP 迁移到 Skills",
        text: "同时保留两套配置，Agent 会收到两份重叠指令。skills 自动迁移会安装技能并保留 MCP 设置；确认不再需要后，可用 `npx storybook remove` 移除 `@storybook/addon-mcp` 与对应配置。",
      },
    ],
  },
  {
    slug: "frameworks",
    title: "框架与 Addons",
    latin: "ECOSYSTEM",
    minutes: 6,
    lede: "12 个官方框架包覆盖主流渲染器，社区维护 Astro、Nuxt 与 SolidJS。Addons 则把文档、测试、主题与设计稿接进同一间工坊。",
    blocks: [
      {
        t: "p",
        text: "框架包把构建器（Vite 或 Webpack）与渲染器（React、Vue、Angular 等）组合成开箱即用的配置。安装时 CLI 会按项目依赖自动选择，不必手动比对。",
      },
      { t: "h", text: "官方框架" },
      {
        t: "table",
        head: ["框架", "包", "说明"],
        rows: [
          ["React", "@storybook/react-vite", "最常用组合，支持 React 18 与 19"],
          [
            "Next.js",
            "@storybook/nextjs-vite",
            "基于 Vite 的 Next 支持；`@storybook/nextjs`（Webpack）在 v11 已弃用",
          ],
          ["TanStack React", "@storybook/tanstack-react", "TanStack Router / Start 应用"],
          ["React Native Web", "@storybook/react-native-web-vite", "在浏览器中调试 RN Web 组件"],
          ["React Native", "@storybook/react-native", "端上工坊，官方称 2026 年增长最快"],
          ["Vue 3", "@storybook/vue3-vite", "单文件组件"],
          ["Angular", "@storybook/angular-vite", "要求 Angular 21+"],
          [
            "SvelteKit / Svelte",
            "@storybook/sveltekit / @storybook/svelte-vite",
            "内置 Svelte CSF 故事语法",
          ],
          [
            "Web Components",
            "@storybook/web-components-vite",
            "内置 Custom Elements Manifest 支持",
          ],
          ["Preact / HTML", "@storybook/preact-vite / @storybook/html-vite", "轻量渲染器"],
        ],
      },
      { t: "h", text: "社区框架" },
      {
        t: "table",
        head: ["框架", "入口", "维护方"],
        rows: [
          ["Astro", "@storybook-astro/framework", "Storybook Astro 社区"],
          ["Nuxt", "@storybook-vue/nuxt", "Storybook Nuxt 社区"],
          ["SolidJS", "storybook-solidjs-vite", "solidjs-community"],
        ],
      },
      { t: "h", text: "官方 Addons" },
      {
        t: "list",
        items: [
          "`@storybook/addon-docs`：生成文档与 Doc Blocks。",
          "`@storybook/addon-a11y`：可访问性审计与视觉模拟。",
          "`@storybook/addon-vitest`：把故事当作浏览器测试运行。",
          "`@storybook/addon-mcp`：在本地开发服务器上提供 MCP 工具。",
          "`@storybook/addon-themes`：切换组件库主题与深色模式。",
          "`@storybook/addon-links`：在故事之间建立跳转链接。",
          "`@storybook/addon-pseudo-states`：切换 :hover、:focus 等伪状态。",
          "社区还有 visual tests、msw、designs、dark-mode、tag-badges 等。",
        ],
      },
      {
        t: "p",
        text: "安装 addon 只需一条命令，CLI 会自动安装依赖、写入 `main.ts` 并同步 `preview.ts` 的类型：",
      },
      { t: "code", lang: "shell", code: "npx storybook add @storybook/addon-a11y" },
      {
        t: "note",
        title: "先选框架，再配 addons",
        text: "框架决定构建与渲染配置，addons 决定工坊里多出哪些面板与检查；两者都在 `.storybook/main.ts` 的 `framework` 与 `addons` 字段里声明。",
      },
    ],
  },
  {
    slug: "publish",
    title: "构建与发布",
    latin: "BUILD & SHARE",
    minutes: 5,
    lede: "storybook build 会把工坊打包成一堆静态文件。放到任何静态托管上，团队、设计师与 Agent 都能通过一个地址查看最新界面。",
    blocks: [
      {
        t: "code",
        lang: "shell",
        code: `npx storybook build
# 产物默认在 storybook-static/`,
      },
      { t: "h", text: "托管到哪里" },
      {
        t: "table",
        head: ["方式", "适合场景", "说明"],
        rows: [
          [
            "Chromatic",
            "团队评审与视觉测试",
            "每次提交自动发布预览地址，并托管视觉测试与 MCP 服务器",
          ],
          [
            "GitHub Pages / Netlify / Vercel",
            "公开或内部手册",
            "把 storybook-static 作为静态站点部署",
          ],
          ["自有静态服务器 / CDN", "内网或合规要求", "设置 --base 路径后上传即可"],
        ],
      },
      {
        t: "p",
        text: "部署在子路径时（例如 `https://example.com/storybook/`），构建时传入 `--base`，或把 `base` 写进配置，确保 iframe 与静态资源路径正确。",
      },
      { t: "h", text: "分享给 Agent" },
      {
        t: "p",
        text: "通过 Chromatic 发布的 Storybook 会自动带上 Chromatic MCP 地址：`https://<branch>--<app-id>.chromatic.com/mcp`。Agent 连接后无需本地运行 Storybook，就能查阅组件清单、props 与示例，让团队把设计系统能力开放给其他项目复用。Chromatic 的 MCP 托管免费。",
      },
      { t: "h", text: "发布前检查清单" },
      {
        t: "list",
        items: [
          "`npx storybook tools test run` 全部通过，可访问性零违规。",
          "关闭或固定无限动画，避免视觉测试抖动。",
          "确认静态资源路径与 `base` 设置一致。",
          "为公开站点配置自定义域名与 HTTPS。",
          "在 PR 里附上预览地址与审阅页链接。",
        ],
      },
      {
        t: "note",
        title: "预览地址即文档",
        text: "把发布地址放进项目 README 与 AGENTS.md，人和 Agent 都会自然地去同一个地方查组件，而不是翻过时的截图。",
      },
    ],
  },
  {
    slug: "releases",
    title: "版本记录与升级",
    latin: "RELEASES",
    minutes: 6,
    lede: "从 2016 年的组件工作台到 2026 年的人机共用工坊。这里是 Storybook 11 的版本时间线与升级要点。",
    blocks: [
      {
        t: "table",
        head: ["版本", "日期", "主题"],
        rows: [
          ["v11.1.1", "2026-12-28", "当前 npm latest，修复 CLI 与技能细节"],
          ["v11.1.0", "2026-12-22", "Agent 工作流、测试与 UI Review 增强"],
          ["v11.0.0", "2026-12-01", "官方 Skills、CSF 4、headless CLI，安装包更小 29%"],
          ["v10.0.0", "2025-10-28", "仅 ESM 发布、CSF 工厂预览、模块自动 mock"],
          ["v9.0.0", "2025-05-28", "以测试与体积为核心，包体积轻 48%、标签组织"],
        ],
      },
      { t: "h", text: "v11 关键更新" },
      {
        t: "list",
        items: [
          "官方 Agent Skills：component-docs、write-stories、test-stories、ui-review，另有 Claude Code 与 Codex 插件。",
          "Headless CLI：`storybook tools`，大多数操作无需启动界面。",
          "CSF 4 稳定：`definePreview`、`preview.meta`、`meta.story` 工厂函数，类型安全且可被 addons 扩展。",
          "所有核心框架支持 docgen（React、Vue、Angular、Web Components、Svelte），服务端 docgen 默认开启。",
          "安装包体积比 v10 小 29%，上下文读取速度最高提升 19 倍。",
          "UI Review 页面：一次查看一次变更涉及的全部状态。",
          "最低要求提升：Node.js 22.12+、TypeScript 5.9+、Vite 6.3+、Angular 21+、React 18+、Svelte 5+ 等。",
          "`storybook/test` 基于 Vitest 5；Vitest addon 要求 Vitest 4+；旧版 test runner 支持移除。",
        ],
      },
      { t: "h", text: "升级步骤" },
      { t: "code", lang: "shell", code: "npx storybook@latest upgrade" },
      {
        t: "p",
        text: "升级命令会运行一系列 automigrate：CSF 工厂转换、skills 安装、Next.js 迁移到 Vite、a11y 与 Vitest 配置调整等。大部分改动自动完成，结束时列出仍需手动处理的条目。",
      },
      {
        t: "list",
        items: [
          "移除：旧版 addon API（TAB 注册、`useThemeParameters` 等）、Viewport 的 `responsiveViewport` 参数。",
          "变更：`storybook dev` 不再自动打开浏览器；`argTypes` 不再出现在 story context。",
          "弃用：`@storybook/nextjs`（Webpack）；移除 Create React App 与 Yarn PnP 支持。",
          "完整清单见官方迁移指南。",
        ],
      },
      { t: "h", text: "升级后的第一件事" },
      {
        t: "code",
        lang: "shell",
        code: `npx storybook automigrate csf-factories
npx storybook automigrate skills
npx storybook tools test run`,
      },
      {
        t: "note",
        title: "留在旧版本",
        text: "如果依赖的框架或浏览器暂时达不到 v11 要求，可以继续使用 10.6.x；v10 仍会收到维护更新，等条件满足后再升级。",
      },
    ],
  },
];
