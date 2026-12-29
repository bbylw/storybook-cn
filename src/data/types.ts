export type CodeLang =
  | "typescript"
  | "javascript"
  | "json"
  | "shell"
  | "css"
  | "html"
  | "markdown"
  | "mdx"
  | "jsx"
  | "tsx"
  | "yaml"
  | "plaintext";

export type Block =
  | { t: "p"; text: string }
  | { t: "h"; text: string }
  | { t: "list"; items: string[]; ordered?: boolean }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "code"; lang?: CodeLang; code: string; title?: string }
  | { t: "tabs"; tabs: { label: string; lang?: CodeLang; code: string }[] }
  | { t: "note"; title?: string; text: string }
  | { t: "embed"; variant: "play-stage" | "agent-workflow" };

export type DocSeed = {
  slug: string;
  title: string;
  latin: string;
  minutes: number;
  lede: string;
  blocks: Block[];
};
