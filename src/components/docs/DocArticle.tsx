import { Link } from "../../lib/router";
import { getNeighbors, groupOf, type DocEntry } from "../../data/docs";
import { Blocks } from "./Blocks";
import { useDocToc } from "./toc-context";

export function DocArticle({ doc }: { doc: DocEntry }) {
  const group = groupOf(doc);
  const { prev, next } = getNeighbors(doc);
  const toc = useDocToc();
  const pad = String(doc.order).padStart(2, "0");

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `${location.pathname}${location.search}#${id}`);
  };

  return (
    <article className="doc">
      <header className="doc-head">
        <nav className="doc-crumb" aria-label="面包屑">
          <Link to="/docs">手册</Link>
          <span aria-hidden="true">/</span>
          <span>{group.label}</span>
        </nav>
        <div className="doc-head__meta">
          <span className="mono-label">
            CHAPTER {pad} · {doc.latin}
          </span>
          <span>阅读约 {doc.minutes} 分钟</span>
        </div>
        <h1 className="doc-head__title">{doc.title}</h1>
        <p className="doc-head__lede">{doc.lede}</p>
      </header>

      {toc.length > 1 && (
        <details className="doc-mobiletoc">
          <summary>
            <span>本页目录</span>
            <em>{toc.length} 节</em>
          </summary>
          <ul>
            {toc.map((heading, index) => (
              <li key={heading.id}>
                <button type="button" onClick={() => jump(heading.id)}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {heading.text}
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}

      <div className="doc-body">
        <Blocks blocks={doc.blocks} />
      </div>

      <footer className="doc-foot">
        <div className="doc-pager">
          {prev ? (
            <Link className="doc-pager__card doc-pager__card--prev" to={`/docs/${prev.slug}`}>
              <span className="mono-label">PREV · {String(prev.order).padStart(2, "0")}</span>
              <strong>{prev.title}</strong>
              <em>上一篇</em>
            </Link>
          ) : (
            <Link className="doc-pager__card doc-pager__card--prev" to="/docs">
              <span className="mono-label">INDEX</span>
              <strong>返回手册首页</strong>
              <em>全部章节</em>
            </Link>
          )}
          {next ? (
            <Link className="doc-pager__card doc-pager__card--next" to={`/docs/${next.slug}`}>
              <span className="mono-label">NEXT · {String(next.order).padStart(2, "0")}</span>
              <strong>{next.title}</strong>
              <em>下一篇</em>
            </Link>
          ) : (
            <Link className="doc-pager__card doc-pager__card--next" to="/">
              <span className="mono-label">FINISH</span>
              <strong>回到工坊首页</strong>
              <em>打开 Storybook</em>
            </Link>
          )}
        </div>
        <p className="doc-foot__note">
          依据 Storybook 11.1 公开文档与发布说明整理 · 最后同步 2026-12-29 · 示例代码以 React + Vite
          为例
        </p>
      </footer>
    </article>
  );
}
