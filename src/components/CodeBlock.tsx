import { useEffect, useMemo, useRef, useState } from "react";
import { highlight } from "sugar-high";
import { copyText } from "../lib/copy";
import { CheckIcon, CopyIcon } from "./ui/Icons";

export type CodeLang = "ts" | "tsx" | "shell" | "json" | "css" | "html" | "md" | "diff" | "text";

const langMap: Record<CodeLang, string> = {
  ts: "typescript",
  tsx: "typescript",
  shell: "shell",
  json: "json",
  css: "css",
  html: "html",
  md: "markdown",
  diff: "diff",
  text: "plaintext",
};

const langTags: Record<CodeLang, string> = {
  ts: "TS",
  tsx: "TSX",
  shell: "SHELL",
  json: "JSON",
  css: "CSS",
  html: "HTML",
  md: "MDX",
  diff: "DIFF",
  text: "TEXT",
};

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function highlightCode(code: string, lang: CodeLang) {
  try {
    return highlight(code, { lang: langMap[lang] as never });
  } catch {
    return escapeHtml(code);
  }
}

type CodeBlockProps = {
  code: string;
  lang?: CodeLang;
  label?: string;
  className?: string;
  compact?: boolean;
};

export function CodeBlock({
  code,
  lang = "ts",
  label,
  className = "",
  compact = false,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);
  const clean = useMemo(() => code.replace(/\n$/, ""), [code]);
  const html = useMemo(() => highlightCode(clean, lang), [clean, lang]);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await copyText(clean);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const caption = label ?? langTags[lang];

  return (
    <div className={`codeblock ${compact ? "codeblock--compact" : ""} ${className}`.trim()}>
      <div className="codeblock__bar">
        <span className="codeblock__label">
          <i aria-hidden="true" />
          {caption}
        </span>
        <span className="codeblock__meta">
          <span className="codeblock__lang">{langTags[lang]}</span>
          <button
            className="codeblock__copy"
            type="button"
            onClick={handleCopy}
            aria-label={copied ? `已复制 ${caption}` : `复制 ${caption}`}
          >
            {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
            <span aria-live="polite">{copied ? "已复制" : "复制"}</span>
          </button>
        </span>
      </div>
      <pre className="codeblock__pre" tabIndex={0} aria-label={`${caption} 代码`}>
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  );
}
