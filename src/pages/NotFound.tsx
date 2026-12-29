import { Link } from "../lib/router";
import { usePageMeta } from "../lib/router";
import { Mark } from "../components/ui/Logo";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

export function NotFound() {
  usePageMeta("页面走失了 · Storybook", "这条路径没有对应的页面。", "/404");
  return (
    <>
      <SiteHeader />
      <main id="main" className="notfound">
        <div className="container notfound__inner">
          <div className="notfound__mark">
            <Mark size={54} />
          </div>
          <span className="mono-label">ERROR 404 · STORY NOT FOUND</span>
          <h1>这条故事没有写好。</h1>
          <p>你访问的路径不存在，或者已经被移到别的章节。回工坊，或者从手册重新开始。</p>
          <div className="notfound__actions">
            <Link className="btn btn--primary" to="/">
              回到首页
            </Link>
            <Link className="btn btn--ghost" to="/docs">
              打开手册
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
