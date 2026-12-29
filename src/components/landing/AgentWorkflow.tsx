import { useState } from "react";
import { CheckIcon, TerminalIcon } from "../ui/Icons";

type LineKind = "cmd" | "out" | "ok" | "dim" | "accent" | "warn" | "blank";

type AgentStep = {
  id: string;
  no: string;
  skill: string;
  title: string;
  blurb: string;
  points: string[];
  cmd: string;
  lines: { kind: LineKind; text: string }[];
  foot: string;
};

const steps: AgentStep[] = [
  {
    id: "docs",
    no: "01",
    skill: "component-docs",
    title: "先查清家底",
    blurb: "动手写任何 UI 之前，Agent 先翻一遍现有组件、props 与用法示例，复用而不是重造。",
    points: [
      "读取组件清单、文档入口与 stories 示例",
      "按需查询单个组件的 props 与代码片段",
      "无需先打开 Storybook，几乎即时返回",
    ],
    cmd: "npx storybook tools docs list",
    lines: [
      { kind: "cmd", text: "$ npx storybook tools docs list" },
      { kind: "out", text: "Button       button       4 stories   docs" },
      { kind: "out", text: "Input        input        3 stories   docs" },
      { kind: "out", text: "SignInForm   signinform   2 stories   docs" },
      { kind: "blank", text: "" },
      { kind: "cmd", text: "$ npx storybook tools docs show --id signinform" },
      { kind: "dim", text: "props  email, password, remember, onSubmit" },
      { kind: "dim", text: "usage  <SignInForm onSubmit={handleSignIn} />" },
      { kind: "ok", text: "✓ 找到 3 个可复用组件，2 个现成表单模式" },
    ],
    foot: "输出为 Markdown 或 --json，方便脚本继续处理",
  },
  {
    id: "write",
    no: "02",
    skill: "write-stories",
    title: "把状态写成故事",
    blurb:
      "每改一个组件，Agent 顺手补齐它的故事：默认、边界、加载、错误，以及需要交互才能到达的状态。",
    points: [
      "按当前 Storybook 版本的最佳实践编写 CSF 4",
      "用 play 函数记录登录、提交等交互流程",
      "每个状态都有稳定的 ID、地址与测试入口",
    ],
    cmd: "npx storybook tools stories changed",
    lines: [
      { kind: "cmd", text: "$ cat src/components/SignInForm.stories.ts" },
      { kind: "out", text: "const meta = preview.meta({ component: SignInForm });" },
      { kind: "out", text: "export const Empty = meta.story({});" },
      { kind: "out", text: "export const InvalidPassword = meta.story({" },
      { kind: "dim", text: "  play: async ({ canvas, userEvent }) => { ... }," },
      { kind: "out", text: "});" },
      { kind: "blank", text: "" },
      { kind: "cmd", text: "$ npx storybook tools stories changed" },
      { kind: "out", text: "SignInForm / Empty              new" },
      { kind: "out", text: "SignInForm / InvalidPassword    new" },
      { kind: "out", text: "SignInForm / Success            new" },
      { kind: "ok", text: "✓ 5 个故事 · 1 个 play 函数 · 1 个可访问性边界" },
    ],
    foot: "故事文件与组件并排放，提交进版本库，全团队共享",
  },
  {
    id: "test",
    no: "03",
    skill: "test-stories",
    title: "在浏览器里自己验收",
    blurb:
      "故事就是测试。Agent 用同一条命令把新增或受影响的故事跑成组件测试，连同可访问性检查一起。",
    points: [
      "Vitest 浏览器模式真实渲染每个 story",
      "play 函数驱动点击、输入与断言",
      "axe-core 同步审计 WCAG 违规项",
    ],
    cmd: "npx storybook tools test run --changed",
    lines: [
      { kind: "cmd", text: "$ npx storybook tools test run --changed" },
      { kind: "ok", text: "✓ SignInForm / Empty            18ms" },
      { kind: "ok", text: "✓ SignInForm / Filled           42ms" },
      { kind: "ok", text: "✓ SignInForm / InvalidPassword 186ms" },
      { kind: "ok", text: "✓ SignInForm / Submitting       61ms" },
      { kind: "ok", text: "✓ SignInForm / Success         201ms" },
      { kind: "blank", text: "" },
      { kind: "out", text: "Test Files  1 passed (1)" },
      { kind: "out", text: "Tests       5 passed (5)" },
      { kind: "ok", text: "✓ 0 failed · 0 accessibility violations · 2.4s" },
    ],
    foot: "失败时返回可读报告，Agent 自己修复并重跑，直到全绿",
  },
  {
    id: "review",
    no: "04",
    skill: "ui-review",
    title: "只审你该看的变更",
    blurb:
      "测试都过了，最后把改动摊开给人看：按组件与受影响页面分组的审阅页，只包含这次变更触及的状态。",
    points: [
      "一条命令生成变更审阅页，无需手工截图",
      "按受影响页面分组，每组附变更摘要",
      "点开任意故事即可回到完整 Storybook 面板",
    ],
    cmd: "npx storybook tools review create --changed",
    lines: [
      { kind: "cmd", text: "$ npx storybook tools review create --changed" },
      { kind: "ok", text: "✓ Review ready · 5 stories · 2 components" },
      { kind: "blank", text: "" },
      { kind: "accent", text: "本次审阅  only what changed" },
      { kind: "out", text: "SignInForm   4 states   Empty · Invalid · Submitting · Success" },
      { kind: "out", text: "Button       1 story    Primary (affected)" },
      { kind: "blank", text: "" },
      { kind: "dim", text: "打开 http://localhost:6007/?path=/review 查看审阅页" },
      { kind: "ok", text: "✓ 12 处改动，已按页面与状态归组" },
    ],
    foot: "人只看视觉影响；测试与检查已经在前面跑完",
  },
];

export function AgentWorkflow({ variant = "landing" }: { variant?: "landing" | "doc" }) {
  const [activeId, setActiveId] = useState("docs");
  const active = steps.find((step) => step.id === activeId) ?? steps[0]!;

  return (
    <div className={`agentflow ${variant === "doc" ? "agentflow--doc" : ""}`.trim()}>
      <div
        className="agentflow__steps"
        role="tablist"
        aria-label="Agent 工作流步骤"
        aria-orientation="vertical"
      >
        {steps.map((step) => {
          const selected = step.id === activeId;
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              id={`agent-tab-${step.id}`}
              aria-selected={selected}
              aria-controls="agent-panel"
              className={`agentstep ${selected ? "is-active" : ""}`}
              onClick={() => setActiveId(step.id)}
            >
              <span className="agentstep__no">{step.no}</span>
              <span className="agentstep__body">
                <span className="agentstep__skill">/{step.skill}</span>
                <strong>{step.title}</strong>
              </span>
            </button>
          );
        })}
      </div>

      <div
        className="agentflow__panel"
        id="agent-panel"
        role="tabpanel"
        aria-labelledby={`agent-tab-${active.id}`}
      >
        <div className="agentflow__intro">
          <p>{active.blurb}</p>
          <ul className="agentflow__points">
            {active.points.map((point) => (
              <li key={point}>
                <CheckIcon size={12} /> {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="agentterm">
          <div className="agentterm__bar">
            <span className="sb-window__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="agentterm__title">
              <TerminalIcon size={13} />
              storybook tools · {active.skill}
            </span>
            <span className="agentterm__tag">headless</span>
          </div>
          <pre className="agentterm__pre" tabIndex={0} aria-label={`${active.skill} 命令输出`}>
            <code>
              {active.lines.map((line, index) => (
                <span className={`agentline agentline--${line.kind}`} key={index}>
                  {line.text || " "}
                </span>
              ))}
            </code>
          </pre>
          <div className="agentterm__foot">
            <span className="agentterm__prompt" aria-hidden="true">
              $
            </span>
            <code>{active.cmd}</code>
            <span className="agentterm__note">{active.foot}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
