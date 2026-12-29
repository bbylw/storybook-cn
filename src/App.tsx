import { useRoute, useScrollManager } from "./lib/router";
import { LandingPage } from "./pages/LandingPage";
import { DocsPage } from "./pages/DocsPage";
import { NotFound } from "./pages/NotFound";

export default function App() {
  const route = useRoute();
  useScrollManager(route);

  let page = <LandingPage />;

  if (route.path === "/docs") {
    page = <DocsPage slug="" />;
  } else if (route.path.startsWith("/docs/")) {
    let slug = route.path.slice("/docs/".length);
    if (slug.endsWith("/")) slug = slug.slice(0, -1);
    try {
      slug = decodeURIComponent(slug);
    } catch {
      /* keep raw slug for malformed input */
    }
    page = slug && !slug.includes("/") ? <DocsPage slug={slug} /> : <NotFound />;
  } else if (route.path !== "/") {
    page = <NotFound />;
  }

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          const node = document.getElementById("main");
          if (node) {
            node.setAttribute("tabindex", "-1");
            node.focus({ preventScroll: false });
            node.scrollIntoView({ block: "start" });
          }
        }}
      >
        跳到正文
      </a>
      {page}
    </>
  );
}
