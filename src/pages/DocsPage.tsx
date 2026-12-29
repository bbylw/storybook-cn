import { DocsLayout } from "../components/docs/DocsLayout";
import { DocArticle } from "../components/docs/DocArticle";
import { DocsHome } from "../components/docs/DocsHome";
import { getDoc, getToc } from "../data/docs";
import { usePageMeta } from "../lib/router";
import { NotFound } from "./NotFound";

export function DocsPage({ slug }: { slug: string }) {
  const doc = slug ? getDoc(slug) : undefined;

  usePageMeta(
    doc ? `${doc.title} · Storybook 手册` : "Storybook 手册 · 目录",
    doc
      ? doc.lede
      : "Storybook 11.1 实操手册：14 篇章节覆盖 story、CSF 4、play 函数、AutoDocs、Vitest 测试、可访问性、Agent Skills 与 headless CLI。",
    slug ? `/docs/${slug}` : "/docs",
  );

  if (slug && !doc) return <NotFound />;

  const toc = doc ? getToc(doc) : [];

  return (
    <DocsLayout doc={doc} toc={toc}>
      {doc ? <DocArticle doc={doc} /> : <DocsHome />}
    </DocsLayout>
  );
}
