import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useRoute } from "../../lib/router";
import { docGroups, type DocEntry, type Heading } from "../../data/docs";
import { Brand } from "../ui/Logo";
import {
  ArrowUpIcon,
  CloseIcon,
  GitHubIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from "../ui/Icons";
import { SearchDialog } from "./SearchDialog";
import { TocContext } from "./toc-context";

type Theme = "paper" | "night";
const THEME_KEY = "storybook-docs-theme";

function readTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === "night" || saved === "paper") return saved;
  } catch {
    /* private mode */
  }
  return "paper";
}

function NavList({ activeSlug, onNavigate }: { activeSlug: string; onNavigate?: () => void }) {
  return (
    <nav className="docs-nav" aria-label="手册章节">
      {docGroups.map((group) => (
        <div className="docs-group" key={group.id}>
          <div className="docs-group__label">
            <span>{group.label}</span>
            <em>{group.latin}</em>
          </div>
          <ul>
            {group.docs.map((item) => {
              const active = item.slug === activeSlug;
              return (
                <li key={item.slug}>
                  <Link
                    to={`/docs/${item.slug}`}
                    className={`docs-link ${active ? "is-active" : ""}`}
                    aria-current={active ? "page" : undefined}
                    onClick={onNavigate}
                  >
                    <span className="docs-link__no">{String(item.order).padStart(2, "0")}</span>
                    <span className="docs-link__title">{item.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function DocsLayout({
  doc,
  toc,
  children,
}: {
  doc?: DocEntry;
  toc: Heading[];
  children: ReactNode;
}) {
  const route = useRoute();
  const [theme, setTheme] = useState<Theme>("paper");
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);
  const burgerRef = useRef<HTMLButtonElement | null>(null);

  const closeDrawer = () => {
    setDrawerOpen(false);
    window.setTimeout(() => burgerRef.current?.focus({ preventScroll: true }), 0);
  };
  const progressValue = useRef(0);
  const activeSlug = doc?.slug ?? "";
  const tocKey = useMemo(() => toc.map((item) => item.id).join("|"), [toc]);

  const isMac = useMemo(() => {
    if (typeof navigator === "undefined") return false;
    return /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
  }, []);

  useEffect(() => {
    setTheme(readTheme());
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* private mode */
    }
  }, [theme]);

  // Close overlays when the chapter changes.
  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [route.path]);

  // Reading progress + header shadow + section spy.
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const next = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${next.toFixed(4)})`;
      }
      progressValue.current = next;
      setScrolled(y > 8);

      const marker = Math.min(150, window.innerHeight * 0.3);
      let current = "";
      for (const heading of toc) {
        const node = document.getElementById(heading.id);
        if (node && node.getBoundingClientRect().top <= marker) current = heading.id;
      }
      setActiveId(current);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [toc, tocKey, route.path]);

  // Global search shortcut.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((value) => !value);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Drawer focus trap.
  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => drawerCloseRef.current?.focus(), 30);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        window.setTimeout(() => burgerRef.current?.focus({ preventScroll: true }), 0);
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) return;
      const nodes = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  // Bring active sidebar link into view.
  useEffect(() => {
    const link = document.querySelector<HTMLElement>(".docs-side .docs-link.is-active");
    link?.scrollIntoView({ block: "nearest" });
  }, [activeSlug]);

  const jumpToHeading = useCallback((id: string) => {
    const node = document.getElementById(id);
    if (!node) return;
    node.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `${location.pathname}${location.search}#${id}`);
    setActiveId(id);
  }, []);

  const toggleTheme = () => setTheme((value) => (value === "paper" ? "night" : "paper"));

  const tocForContext = useMemo(() => toc, [tocKey, toc]);

  return (
    <div className="docs-root" data-docs-theme={theme}>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          const node = document.getElementById("main");
          if (node) {
            node.setAttribute("tabindex", "-1");
            node.focus();
          }
        }}
      >
        跳到正文
      </a>

      <header className={`docs-head ${scrolled ? "is-scrolled" : ""}`}>
        <div className="docs-head__inner">
          <Link to="/" className="docs-head__brand" aria-label="回到首页">
            <Brand />
          </Link>
          <span className="docs-head__divider" aria-hidden="true" />
          <span className="docs-head__label">手册</span>

          <button
            type="button"
            className="docs-searchbtn"
            onClick={() => setSearchOpen(true)}
            aria-label="搜索手册"
            aria-haspopup="dialog"
          >
            <SearchIcon size={16} />
            <span>搜索手册…</span>
            <kbd>{isMac ? "⌘ K" : "Ctrl K"}</kbd>
          </button>

          <div className="docs-head__actions">
            <button
              type="button"
              className="iconbtn"
              onClick={toggleTheme}
              aria-label={theme === "paper" ? "切换到夜间主题" : "切换到纸质主题"}
              title={theme === "paper" ? "夜间主题" : "纸质主题"}
            >
              {theme === "paper" ? <MoonIcon size={17} /> : <SunIcon size={17} />}
            </button>
            <a
              className="iconbtn"
              href="https://github.com/storybookjs/storybook"
              target="_blank"
              rel="noreferrer"
              aria-label="在 GitHub 打开 storybookjs/storybook"
              title="GitHub"
            >
              <GitHubIcon size={17} />
            </a>
            <Link to="/" className="docs-head__home">
              工坊首页
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className="iconbtn docs-burger"
              onClick={() => setDrawerOpen(true)}
              aria-label="打开手册目录"
              aria-expanded={drawerOpen}
              aria-controls="docs-drawer"
            >
              <MenuIcon size={19} />
            </button>
          </div>
        </div>
        <div className="docs-progress" aria-hidden="true">
          <i ref={progressRef} />
        </div>
      </header>

      <div className="docs-layout">
        <aside className="docs-side" aria-label="手册目录">
          <div className="docs-side__scroll">
            <div className="docs-side__head">
              <span className="mono-label">CONTENTS</span>
              <span>14 篇 · v11.1.1</span>
            </div>
            <NavList activeSlug={activeSlug} />
          </div>
          <div className="docs-side__foot">
            <span className="mono-label">EDITION</span>
            <div className="docs-side__ver">
              <span>2026 · 第 11 版</span>
              <em>MIT</em>
            </div>
            <p>Stories · Play · Docs · Tests</p>
          </div>
        </aside>

        <main id="main" className="docs-main" tabIndex={-1}>
          <TocContext.Provider value={tocForContext}>{children}</TocContext.Provider>
        </main>

        <aside className="docs-toc" aria-label="本页目录">
          <div className="docs-toc__inner">
            <span className="mono-label">ON THIS PAGE</span>
            {toc.length > 0 ? (
              <ul>
                {toc.map((heading, index) => (
                  <li key={heading.id}>
                    <button
                      type="button"
                      className={activeId === heading.id ? "is-active" : ""}
                      onClick={() => jumpToHeading(heading.id)}
                    >
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {heading.text}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="docs-toc__start">
                <p>第一次来？按顺序读，三篇就能跑起来。</p>
                <Link to="/docs/why">01 为什么是 Storybook</Link>
                <Link to="/docs/install">02 安装与项目要求</Link>
                <Link to="/docs/story">03 写下一个 Story</Link>
              </div>
            )}
            <button
              type="button"
              className="docs-toc__top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <ArrowUpIcon size={13} />
              回到顶部
            </button>
          </div>
        </aside>
      </div>

      {drawerOpen && (
        <div className="docs-drawer" id="docs-drawer">
          <div className="docs-drawer__backdrop" onClick={closeDrawer} />
          <div
            className="docs-drawer__panel"
            role="dialog"
            aria-modal="true"
            aria-label="手册目录"
            ref={drawerRef}
          >
            <div className="docs-drawer__head">
              <Brand />
              <button
                ref={drawerCloseRef}
                type="button"
                className="iconbtn"
                onClick={closeDrawer}
                aria-label="关闭手册目录"
              >
                <CloseIcon size={18} />
              </button>
            </div>
            <div className="docs-drawer__scroll">
              <NavList activeSlug={activeSlug} onNavigate={() => setDrawerOpen(false)} />
            </div>
            <div className="docs-drawer__foot">
              <span>14 篇 · v11.1.1 · 约 85 分钟</span>
              <Link to="/" onClick={() => setDrawerOpen(false)}>
                回到工坊首页
              </Link>
            </div>
          </div>
        </div>
      )}

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
