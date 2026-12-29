import { useEffect, useRef, useState } from "react";
import { Link, useRoute } from "../lib/router";
import { Brand } from "./ui/Logo";
import { CloseIcon, GitHubIcon, MenuIcon } from "./ui/Icons";

const links = [
  { label: "故事", href: "#stories", section: "stories" },
  { label: "交互", href: "#play", section: "play" },
  { label: "人机", href: "#agents", section: "agents" },
  { label: "开始", href: "#start", section: "start" },
];

const SECTIONS = ["stories", "play", "agents", "docs", "stack", "start"];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const route = useRoute();
  const burgerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (route.path !== "/") {
      setActiveSection("");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const marker = Math.min(180, window.innerHeight * 0.32);
      let current = "";
      for (const id of SECTIONS) {
        const node = document.getElementById(id);
        if (node && node.getBoundingClientRect().top <= marker) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = "start";
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [route.path]);

  useEffect(() => {
    setOpen(false);
  }, [route.path, route.hash]);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      const menu = menuRef.current;
      menu?.querySelector<HTMLElement>("a, button")?.focus();
      const onKey = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setOpen(false);
          return;
        }
        if (event.key !== "Tab" || !menu) return;
        const items = Array.from(
          menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
        );
        const first = items[0];
        const last = items[items.length - 1];
        if (!first || !last) return;
        const current = document.activeElement;
        if (event.shiftKey && (current === first || !menu.contains(current))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && current === last) {
          event.preventDefault();
          first.focus();
        }
      };
      document.addEventListener("keydown", onKey);
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", onKey);
        document.body.style.overflow = previous;
      };
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      burgerRef.current?.focus();
    }
    return undefined;
  }, [open]);

  return (
    <>
      <header className={`site-head ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
        <div className="container site-head__inner">
          <div className="site-head__left">
            <Brand />
          </div>
          <nav className="site-head__nav" aria-label="页面导航">
            {links.map((item) => {
              const active = route.path === "/" && activeSection === item.section;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={active ? "is-active" : ""}
                  aria-current={active ? "location" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="site-head__actions">
            <a
              className="head-ghost"
              href="https://github.com/storybookjs/storybook"
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
            <Link className="btn btn--sm btn--primary" to="/docs">
              打开手册
            </Link>
            <button
              ref={burgerRef}
              className="head-burger"
              type="button"
              aria-label={open ? "关闭菜单" : "打开菜单"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu ${open ? "is-open" : ""}`}
        hidden={!open}
      >
        <nav className="mobile-menu__nav" aria-label="移动端导航">
          {links.map((item, index) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              <span className="mobile-menu__no">0{index + 1}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <a
            className="btn btn--ghost"
            href="https://github.com/storybookjs/storybook"
            target="_blank"
            rel="noreferrer"
          >
            <GitHubIcon size={16} />
            GitHub
          </a>
          <Link className="btn btn--primary" to="/docs" onClick={() => setOpen(false)}>
            打开完整手册
          </Link>
        </div>
      </div>
    </>
  );
}
