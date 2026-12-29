import { useState } from "react";
import { CodeBlock } from "../CodeBlock";
import { CopyIcon, CheckIcon } from "../ui/Icons";
import { copyText } from "../../lib/copy";
import { renderInline } from "../../lib/inline";
import { headingId } from "../../data/docs";
import type { Block, CodeLang as DataLang } from "../../data/types";
import { AgentWorkflow } from "../landing/AgentWorkflow";
import { PlayStage } from "../landing/PlayStage";

type UiLang = "ts" | "tsx" | "shell" | "json" | "css" | "html" | "md" | "text";

const LANG_MAP: Record<DataLang, { lang: UiLang; label: string }> = {
  typescript: { lang: "ts", label: "TS" },
  tsx: { lang: "tsx", label: "TSX" },
  javascript: { lang: "ts", label: "JS" },
  jsx: { lang: "tsx", label: "JSX" },
  json: { lang: "json", label: "JSON" },
  shell: { lang: "shell", label: "SHELL" },
  css: { lang: "css", label: "CSS" },
  html: { lang: "html", label: "HTML" },
  markdown: { lang: "md", label: "MD" },
  mdx: { lang: "md", label: "MDX" },
  yaml: { lang: "text", label: "YAML" },
  plaintext: { lang: "text", label: "TEXT" },
};

function CodeTabs({ tabs }: { tabs: Extract<Block, { t: "tabs" }>["tabs"] }) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const current = tabs[active] ?? tabs[0];
  const mapped = LANG_MAP[current.lang ?? "shell"];

  const onCopy = async () => {
    try {
      await copyText(current.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="doc-codetabs">
      <div className="doc-codetabs__bar" role="tablist" aria-label="选择包管理器">
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            id={`codetab-${index}`}
            aria-selected={index === active}
            className={index === active ? "is-active" : ""}
            onClick={() => setActive(index)}
          >
            {tab.label}
          </button>
        ))}
        <span className="doc-codetabs__lang">{mapped.label}</span>
        <button type="button" className="doc-codetabs__copy" onClick={onCopy} aria-label="复制命令">
          {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
          <span>{copied ? "已复制" : "复制"}</span>
        </button>
      </div>
      <pre className="doc-codetabs__pre" tabIndex={0}>
        <code>{current.code}</code>
      </pre>
    </div>
  );
}

function DocTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="doc-tablewrap" tabIndex={0} role="region" aria-label="表格">
      <table className="doc-table">
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col">
                {renderInline(cell)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{renderInline(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.t) {
          case "p":
            return (
              <p key={index} className="doc-p">
                {renderInline(block.text)}
              </p>
            );
          case "h": {
            const id = headingId(index);
            return (
              <h2 key={index} id={id} className="doc-h">
                <a
                  className="doc-anchor"
                  href={`#${id}`}
                  aria-label={`本节链接：${block.text}`}
                  onClick={(event) => {
                    event.preventDefault();
                    document
                      .getElementById(id)
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    history.replaceState(null, "", `${location.pathname}${location.search}#${id}`);
                  }}
                >
                  #
                </a>
                {block.text}
              </h2>
            );
          }
          case "list": {
            const Tag = block.ordered ? "ol" : "ul";
            return (
              <Tag key={index} className="doc-list">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item)}</li>
                ))}
              </Tag>
            );
          }
          case "table":
            return <DocTable key={index} head={block.head} rows={block.rows} />;
          case "code": {
            const mapped = LANG_MAP[block.lang ?? "typescript"];
            const captions: Record<UiLang, string> = {
              ts: "TypeScript 示例",
              tsx: "React 组件",
              shell: "终端命令",
              json: "JSON 配置",
              css: "CSS 样式",
              html: "HTML 片段",
              md: "MDX 文档",
              text: "纯文本",
            };
            return (
              <div key={index} className="doc-code">
                <CodeBlock
                  code={block.code}
                  lang={mapped.lang}
                  label={block.title ?? captions[mapped.lang]}
                />
              </div>
            );
          }
          case "tabs":
            return <CodeTabs key={index} tabs={block.tabs} />;
          case "note":
            return (
              <aside key={index} className="doc-note">
                <span className="doc-note__label">{block.title ? block.title : "NOTE"}</span>
                <p>{renderInline(block.text)}</p>
              </aside>
            );
          case "embed":
            return (
              <div key={index} className="doc-embed">
                {block.variant === "play-stage" ? (
                  <PlayStage variant="doc" />
                ) : (
                  <AgentWorkflow variant="doc" />
                )}
              </div>
            );
          default:
            return null;
        }
      })}
    </>
  );
}
