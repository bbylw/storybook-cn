import { Link } from "../lib/router";
import { useReducedMotion } from "../lib/hooks";
import { Brand } from "./ui/Logo";
import { ArrowUpIcon } from "./ui/Icons";

type FooterLink = { label: string; to?: string; href?: string };
type FooterColumn = { title: string; links: FooterLink[] };

const columns: FooterColumn[] = [
  {
    title: "探索",
    links: [
      { label: "故事切片", href: "#stories" },
      { label: "交互剧本", href: "#play" },
      { label: "Agent 工作流", href: "#agents" },
      { label: "快速开始", href: "#start" },
    ],
  },
  {
    title: "手册",
    links: [
      { label: "快速安装", to: "/docs/install" },
      { label: "CSF 4 工厂 API", to: "/docs/csf" },
      { label: "把 Story 当测试", to: "/docs/test" },
      { label: "headless CLI", to: "/docs/cli" },
    ],
  },
  {
    title: "项目",
    links: [
      { label: "GitHub 源码", href: "https://github.com/storybookjs/storybook" },
      { label: "npm 包", href: "https://www.npmjs.com/package/storybook" },
      { label: "品牌素材", href: "https://github.com/storybookjs/brand" },
      { label: "Discord 社区", href: "https://discord.gg/storybook" },
    ],
  },
];

export function SiteFooter() {
  const reduced = useReducedMotion();
  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="site-foot">
      <div className="container">
        <div className="site-foot__top">
          <div className="site-foot__brand">
            <Brand />
            <p>
              人机共用的 UI 工坊。
              <br />
              把组件、故事与测试放在同一处。
            </p>
            <div className="site-foot__tags">
              <span>v11.1.1</span>
              <span>MIT License</span>
              <span>React · Vue · Angular · Svelte</span>
            </div>
          </div>

          <div className="site-foot__cols">
            {columns.map((column) => (
              <div className="site-foot__col" key={column.title}>
                <span className="mono-label">{column.title}</span>
                <ul>
                  {column.links.map((link) =>
                    link.to ? (
                      <li key={link.label}>
                        <Link to={link.to}>{link.label}</Link>
                      </li>
                    ) : (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target={link.href?.startsWith("#") ? undefined : "_blank"}
                          rel={link.href?.startsWith("#") ? undefined : "noreferrer"}
                        >
                          {link.label}
                        </a>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="site-foot__markrow" aria-hidden="true">
          <span className="site-foot__mark">Storybook</span>
        </div>

        <div className="site-foot__bottom">
          <p>© 2026 Storybook · MIT License · 内容依据 Storybook 11.1 公开资料整理</p>
          <p className="site-foot__colophon">
            Designed as a living workshop · Built with vite-plus
          </p>
          <button type="button" className="site-foot__topbtn" onClick={backToTop}>
            <ArrowUpIcon size={14} />
            回到顶部
          </button>
        </div>
      </div>
    </footer>
  );
}
