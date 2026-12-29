import { Hero } from "../components/landing/Hero";
import { LandingSections } from "../components/landing/LandingSections";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { usePageMeta } from "../lib/router";

export function LandingPage() {
  usePageMeta(
    "Storybook — 把 UI 拆开，看见每一种状态",
    "Storybook 是构建、测试与记录 UI 组件的工坊。人机共用的 UI 工坊：stories、play 函数、Vitest 浏览器测试、AutoDocs 与官方 Agent skills，覆盖 React、Vue、Angular、Svelte 等 12 个官方框架。",
    "/",
  );

  return (
    <>
      <SiteHeader />
      <main id="main" className="landing">
        <Hero />
        <LandingSections />
      </main>
      <SiteFooter />
    </>
  );
}
