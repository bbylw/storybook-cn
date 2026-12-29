import { useEffect, useRef, useState } from "react";
import { copyText } from "../../lib/copy";
import { CheckIcon, CopyIcon } from "../ui/Icons";

type Framework = {
  name: string;
  pkg: string;
  kind: "official" | "community";
};

const frameworks: Framework[] = [
  { name: "React", pkg: "@storybook/react-vite", kind: "official" },
  { name: "Next.js", pkg: "@storybook/nextjs-vite", kind: "official" },
  { name: "TanStack React", pkg: "@storybook/tanstack-react", kind: "official" },
  { name: "React Native Web", pkg: "@storybook/react-native-web-vite", kind: "official" },
  { name: "React Native", pkg: "@storybook/react-native", kind: "official" },
  { name: "Vue 3", pkg: "@storybook/vue3-vite", kind: "official" },
  { name: "Angular", pkg: "@storybook/angular-vite", kind: "official" },
  { name: "SvelteKit", pkg: "@storybook/sveltekit", kind: "official" },
  { name: "Svelte", pkg: "@storybook/svelte-vite", kind: "official" },
  { name: "Web Components", pkg: "@storybook/web-components-vite", kind: "official" },
  { name: "Preact", pkg: "@storybook/preact-vite", kind: "official" },
  { name: "HTML", pkg: "@storybook/html-vite", kind: "official" },
  { name: "Astro", pkg: "@storybook-astro/framework", kind: "community" },
  { name: "Nuxt", pkg: "@storybook-vue/nuxt", kind: "community" },
  { name: "SolidJS", pkg: "storybook-solidjs-vite", kind: "community" },
];

const addons = [
  "docs",
  "a11y",
  "vitest",
  "mcp",
  "themes",
  "links",
  "pseudo-states",
  "visual tests",
  "msw",
  "designs",
];

const requirements = [
  "Node.js 22.12+",
  "TypeScript 5.9+",
  "Vite 6.3+",
  "React 18+",
  "Vue 3+",
  "Angular 21+",
  "Svelte 5+",
  "Vitest 4+",
];

export function FrameworkIndex() {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const handleCopy = async (pkg: string) => {
    try {
      await copyText(pkg);
      setCopied(pkg);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="fw">
      <div className="fw__list" role="list" aria-label="支持的框架与对应包名">
        {frameworks.map((item, index) => {
          const isCopied = copied === item.pkg;
          return (
            <button
              type="button"
              role="listitem"
              key={item.pkg}
              className={`fw__row ${item.kind === "community" ? "fw__row--community" : ""}`}
              onClick={() => void handleCopy(item.pkg)}
              aria-label={`复制 ${item.name} 的包名 ${item.pkg}`}
            >
              <span className="fw__no">{String(index + 1).padStart(2, "0")}</span>
              <span className="fw__name">
                {item.name}
                <em>{item.kind === "official" ? "官方" : "社区"}</em>
              </span>
              <code className="fw__pkg">{item.pkg}</code>
              <span className={`fw__copy ${isCopied ? "is-copied" : ""}`} aria-live="polite">
                {isCopied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                <span>{isCopied ? "已复制" : "复制"}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="fw__foot">
        <div className="fw__addons">
          <span className="mono-label">ADDONS</span>
          <div className="fw__chips">
            {addons.map((name) => (
              <span className="fw__chip" key={name}>
                {name}
              </span>
            ))}
          </div>
        </div>
        <div className="fw__req">
          <span className="mono-label">REQUIREMENTS</span>
          <div className="fw__chips">
            {requirements.map((name) => (
              <span className="fw__reqitem" key={name}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
