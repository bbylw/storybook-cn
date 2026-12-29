import { useEffect, useMemo, useRef, useState } from "react";
import { copyText } from "../../lib/copy";
import { Link } from "../../lib/router";
import { highlightCode } from "../CodeBlock";
import { CheckIcon, CopyIcon, GitHubIcon, SparkIcon } from "../ui/Icons";

type PM = "npm" | "pnpm" | "yarn";

const createCommands: Record<PM, string> = {
  npm: "npm create storybook@latest",
  pnpm: "pnpm --allow-build=esbuild create storybook@latest",
  yarn: "yarn create storybook@latest",
};

const storySnippet = `import preview from "../.storybook/preview";
import { Button } from "./Button";

const meta = preview.meta({ component: Button });

export const Primary = meta.story({
  args: { label: "开始构建", variant: "solid" },
});`;

const releases = [
  { date: "2026-12-28", version: "v11.1.1", note: "修复若干 CLI 与技能安装细节" },
  { date: "2026-12-22", version: "v11.1.0", note: "Agent 工作流稳定版与测试增强" },
  { date: "2026-12-01", version: "v11.0.0", note: "官方 Skills、CSF 4 工厂 API、29% 更小的包" },
  { date: "2025-10-28", version: "v10.0.0", note: "仅 ESM 发布、体积更小、CSF 工厂预览" },
];

export function QuickStart() {
  const [pm, setPm] = useState<PM>("npm");
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);
  const cmd = createCommands[pm];
  const codeHtml = useMemo(() => highlightCode(storySnippet, "ts"), []);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const copyCommand = async () => {
    try {
      await copyText(cmd);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="quick">
      <div className="quick__main">
        <div className="quick__pm">
          <span className="mono-label">选择包管理器</span>
          <div className="quick__pmtabs" role="tablist" aria-label="包管理器">
            {(["npm", "pnpm", "yarn"] as PM[]).map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={pm === item}
                className={pm === item ? "is-active" : ""}
                onClick={() => {
                  setPm(item);
                  setCopied(false);
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="quick__cmd">
          <span className="quick__prompt" aria-hidden="true">
            $
          </span>
          <code>{cmd}</code>
          <button
            type="button"
            className="quick__copy"
            onClick={() => void copyCommand()}
            aria-label={copied ? "已复制安装命令" : "复制安装命令"}
          >
            {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
            <span aria-live="polite">{copied ? "已复制" : "复制"}</span>
          </button>
        </div>

        <ol className="quick__steps">
          <li className="qstep">
            <span className="qstep__no">01</span>
            <div className="qstep__body">
              <h3>初始化</h3>
              <p>
                在项目根目录运行上面的命令。CLI 会识别你的框架，生成 <code>.storybook/</code>{" "}
                配置、安装官方 skills，并写好几个可以立刻打开的示例故事。
              </p>
            </div>
          </li>
          <li className="qstep">
            <span className="qstep__no">02</span>
            <div className="qstep__body">
              <h3>写下一个 Story</h3>
              <p>
                在组件旁边新建文件，用 CSF 4
                的工厂函数声明组件与状态；参数写错、类型不符，编辑器会直接提示。
              </p>
              <div className="qstep__code">
                <div className="qstep__codebar">
                  <span>Button.stories.ts</span>
                  <span>CSF 4</span>
                </div>
                <pre tabIndex={0} aria-label="CSF 4 故事示例">
                  <code dangerouslySetInnerHTML={{ __html: codeHtml }} />
                </pre>
              </div>
            </div>
          </li>
          <li className="qstep">
            <span className="qstep__no">03</span>
            <div className="qstep__body">
              <h3>打开、测试、发布</h3>
              <p>
                运行 <code>npm run storybook</code> 在本地打开工坊；用{" "}
                <code>npx storybook tools test run</code> 在命令行跑完所有故事与可访问性检查；再用{" "}
                <code>npx storybook build</code> 产出可以部署的静态站点。
              </p>
            </div>
          </li>
        </ol>
      </div>

      <aside className="quick__side">
        <div className="releasecard">
          <div className="releasecard__top">
            <span className="mono-label">CURRENT RELEASE</span>
            <span className="releasecard__date">2026-12-28</span>
          </div>
          <div className="releasecard__version">v11.1.1</div>
          <p className="releasecard__tagline">
            人机共用的 UI 工坊。官方 skills、无需界面的 tools
            命令、类型安全的故事，以及更小的安装体积。
          </p>
          <ul className="releasecard__list">
            {releases.map((item) => (
              <li key={item.version}>
                <span className="releasecard__ver">{item.version}</span>
                <span className="releasecard__note">{item.note}</span>
                <time>{item.date.slice(5)}</time>
              </li>
            ))}
          </ul>
          <Link className="textlink" to="/docs/releases">
            查看完整版本记录
          </Link>
        </div>

        <div className="quick__note">
          <SparkIcon size={14} />
          <p>
            Storybook 11 要求 <code>Node.js 22.12+</code>、<code>TypeScript 5.9+</code> 与{" "}
            <code>Vite 6.3+</code>。从 v10 升级只需一条命令：
            <code>npx storybook@latest upgrade</code>，大多数破坏性变更会自动迁移。
          </p>
        </div>
      </aside>

      <div className="finale">
        <div className="finale__copy">
          <span className="mono-label">THE WORKSHOP IS OPEN</span>
          <h2>
            把下一块界面，
            <br />
            放进工坊里。
          </h2>
        </div>
        <div className="finale__actions">
          <Link className="btn btn--primary btn--lg" to="/docs">
            打开完整手册
          </Link>
          <a
            className="btn btn--ghost btn--lg"
            href="https://github.com/storybookjs/storybook"
            target="_blank"
            rel="noreferrer"
          >
            <GitHubIcon size={16} />
            GitHub 源码
          </a>
        </div>
      </div>
    </div>
  );
}
