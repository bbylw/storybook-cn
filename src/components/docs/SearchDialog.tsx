import { useEffect, useMemo, useRef, useState } from "react";
import { navigate } from "../../lib/router";
import { allDocs, docGroups, searchDocs, type DocEntry } from "../../data/docs";
import { CloseIcon, SearchIcon } from "../ui/Icons";

type SearchDialogProps = {
  open: boolean;
  onClose: () => void;
};

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const hits = useMemo(() => {
    if (!query.trim()) return [];
    return searchDocs(query, 10).map((hit) => ({ doc: hit.doc, snippet: hit.snippet }));
  }, [query]);

  const showDefault = !query.trim();
  const navItems: DocEntry[] = useMemo(
    () => (showDefault ? allDocs.slice(0, 8) : hits.map((h) => h.doc)),
    [showDefault, hits],
  );

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key === "Tab" && panelRef.current) {
        const nodes = panelRef.current.querySelectorAll<HTMLElement>(
          'input, button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const node = listRef.current.querySelector<HTMLElement>(`[data-index="${active}"]`);
    node?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  if (!open) return null;

  const go = (doc: DocEntry) => {
    onClose();
    navigate(`/docs/${doc.slug}`);
  };

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => Math.min(navItems.length - 1, value + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => Math.max(0, value - 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = navItems[active];
      if (target) go(target);
    }
  };

  return (
    <div
      className="search-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="search-panel"
        role="dialog"
        aria-modal="true"
        aria-label="搜索手册"
        ref={panelRef}
      >
        <div className="search-panel__field">
          <SearchIcon size={19} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onInputKeyDown}
            type="search"
            placeholder="搜索故事、CSF 4、play、Agent Skills、Vitest…"
            aria-label="搜索手册关键词"
            aria-controls="search-results"
            aria-activedescendant={navItems[active] ? `search-item-${active}` : undefined}
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="button"
            className="search-panel__close"
            onClick={onClose}
            aria-label="关闭搜索"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="search-panel__results" id="search-results" role="listbox" ref={listRef}>
          {showDefault ? (
            <>
              <div className="search-panel__hint">
                <span className="mono-label">快速跳转</span>
                <span>输入关键词可搜索标题、正文与代码</span>
              </div>
              {navItems.map((doc, index) => (
                <button
                  key={doc.slug}
                  id={`search-item-${index}`}
                  data-index={index}
                  type="button"
                  role="option"
                  aria-selected={index === active}
                  className={`search-hit ${index === active ? "is-active" : ""}`}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => go(doc)}
                >
                  <span className="search-hit__no">{String(doc.order).padStart(2, "0")}</span>
                  <span className="search-hit__main">
                    <strong>{doc.title}</strong>
                    <small>{doc.lede}</small>
                  </span>
                  <span className="search-hit__latin">{doc.latin}</span>
                </button>
              ))}
              <div className="search-panel__more">
                {docGroups.map((group) => (
                  <span key={group.id}>
                    {group.label} · {group.docs.length} 篇
                  </span>
                ))}
              </div>
            </>
          ) : hits.length > 0 ? (
            hits.map((hit, index) => (
              <button
                key={hit.doc.slug}
                id={`search-item-${index}`}
                data-index={index}
                type="button"
                role="option"
                aria-selected={index === active}
                className={`search-hit ${index === active ? "is-active" : ""}`}
                onMouseEnter={() => setActive(index)}
                onClick={() => go(hit.doc)}
              >
                <span className="search-hit__no">{String(hit.doc.order).padStart(2, "0")}</span>
                <span className="search-hit__main">
                  <strong>{hit.doc.title}</strong>
                  <small>{hit.snippet}</small>
                </span>
                <span className="search-hit__latin">{hit.doc.latin}</span>
              </button>
            ))
          ) : (
            <div className="search-panel__empty">
              <strong>没有找到与「{query.trim()}」相关的章节</strong>
              <p>试试更短的关键词，例如 csf、play、a11y、skills 或 vitest。</p>
            </div>
          )}
        </div>

        <div className="search-panel__foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> 选择
          </span>
          <span>
            <kbd>↵</kbd> 打开
          </span>
          <span>
            <kbd>esc</kbd> 关闭
          </span>
          <em>{allDocs.length} 篇手册 · 本地即时搜索</em>
        </div>
      </div>
    </div>
  );
}
