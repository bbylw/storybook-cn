import { Link } from "../../lib/router";
import { allDocs, docGroups } from "../../data/docs";
import { CodeBlock } from "../CodeBlock";
import { ExternalIcon, GitHubIcon } from "../ui/Icons";

const START = ["why", "install", "story"];

export function DocsHome() {
  const startDocs = START.map((slug) => allDocs.find((doc) => doc.slug === slug)).filter(Boolean);

  return (
    <div className="doc-home">
      <header className="doc-home__hero">
        <div className="doc-home__eyebrow">
          <span className="mono-label">FIELD MANUAL · 2026 EDITION</span>
          <span className="mono-label">v11.1.1</span>
        </div>
        <h1 className="doc-home__title">
          一本写给界面工坊的
          <br />
          <em>实操手册</em>。
        </h1>
        <p className="doc-home__lede">
          从第一条 story 到 Agent 自动写故事、跑测试、做审阅。每一章都以 Storybook 11.1
          的真实能力为准，示例以 React + Vite 为主，概念适用于所有官方框架。
        </p>
        <dl className="doc-home__stats">
          <div>
            <dt>章节</dt>
            <dd>14 篇</dd>
          </div>
          <div>
            <dt>部分</dt>
            <dd>4 个</dd>
          </div>
          <div>
            <dt>预计阅读</dt>
            <dd>约 85 分钟</dd>
          </div>
          <div>
            <dt>对应版本</dt>
            <dd>v11.1.1</dd>
          </div>
        </dl>
      </header>

      <section className="doc-home__start" aria-labelledby="start-heading">
        <div className="doc-home__sechead">
          <span className="mono-label">START HERE</span>
          <h2 id="start-heading">如果只读三篇</h2>
        </div>
        <div className="doc-home__startlist">
          {startDocs.map((doc) => (
            <Link key={doc!.slug} to={`/docs/${doc!.slug}`} className="doc-home__startcard">
              <span className="doc-home__startno">{String(doc!.order).padStart(2, "0")}</span>
              <span className="doc-home__startmain">
                <strong>{doc!.title}</strong>
                <small>{doc!.lede}</small>
              </span>
              <span className="doc-home__startmeta">{doc!.minutes} 分钟</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="doc-home__groups" aria-label="全部章节">
        {docGroups.map((group) => (
          <div className="doc-home__group" key={group.id}>
            <div className="doc-home__grouphead">
              <span className="mono-label">{group.latin}</span>
              <h2>{group.label}</h2>
              <em>{String(group.docs.length).padStart(2, "0")} 篇</em>
            </div>
            <ul>
              {group.docs.map((doc) => (
                <li key={doc.slug}>
                  <Link to={`/docs/${doc.slug}`}>
                    <span className="doc-home__linkno">{String(doc.order).padStart(2, "0")}</span>
                    <span className="doc-home__linkmain">
                      <strong>{doc.title}</strong>
                      <small>{doc.lede}</small>
                    </span>
                    <span className="doc-home__linktime">{doc.minutes}′</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="doc-home__install" aria-labelledby="install-heading">
        <div className="doc-home__installcopy">
          <span className="mono-label">ONE COMMAND</span>
          <h2 id="install-heading">先把工坊开起来。</h2>
          <p>
            在项目根目录执行下面的命令，CLI 会识别框架并生成配置与示例。需要先装上最新的 Node.js
            22.12+ 与 pnpm（或 npm / yarn）。
          </p>
          <div className="doc-home__installactions">
            <Link className="btn btn--primary" to="/docs/install">
              读安装章节
            </Link>
            <a
              className="btn btn--ghost"
              href="https://github.com/storybookjs/storybook"
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon size={15} />
              源码
              <ExternalIcon size={13} />
            </a>
          </div>
        </div>
        <div className="doc-home__installcode">
          <CodeBlock code={"npm create storybook@latest"} lang="shell" label="npm · 初始化" />
        </div>
      </section>
    </div>
  );
}
