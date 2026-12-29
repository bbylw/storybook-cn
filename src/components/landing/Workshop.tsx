import { useEffect, useMemo, useRef, useState } from "react";
import {
  buildStorySource,
  formatArgValue,
  workshopComponents,
  workshopStories,
  type ArgValue,
  type WorkshopComponent,
  type WorkshopStory,
} from "../../data/workshop";
import { copyText } from "../../lib/copy";
import { highlightCode } from "../CodeBlock";
import {
  CheckIcon,
  CloseIcon,
  CopyIcon,
  DesktopIcon,
  PhoneIcon,
  SparkIcon,
  TabletIcon,
} from "../ui/Icons";

type Viewport = "desktop" | "tablet" | "mobile";
type InspectorTab = "controls" | "actions" | "a11y";

type ActionEntry = {
  id: number;
  name: string;
  payload: string;
  time: string;
};

type CheckResult = {
  title: string;
  detail: string;
  ok: boolean;
};

function ButtonPreview({
  args,
  onAction,
}: {
  args: Record<string, ArgValue>;
  onAction: () => void;
}) {
  const label = String(args.label ?? "");
  const variant = String(args.variant ?? "solid");
  const size = String(args.size ?? "md");
  const loading = Boolean(args.loading);
  const disabled = Boolean(args.disabled);
  const icon = Boolean(args.icon);

  return (
    <button
      type="button"
      className={`sb-btn sb-btn--${variant} sb-btn--${size}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      onClick={onAction}
    >
      {loading ? <span className="sb-btn__spin" aria-hidden="true" /> : null}
      <span>{label || " "}</span>
      {icon && !loading ? <SparkIcon size={13} className="sb-btn__spark" /> : null}
    </button>
  );
}

function BadgePreview({ args }: { args: Record<string, ArgValue> }) {
  const label = String(args.label ?? "");
  const tone = String(args.tone ?? "ink");
  const dot = Boolean(args.dot);
  return (
    <span className={`sb-badge sb-badge--${tone}`}>
      {dot ? <i className="sb-badge__dot" aria-hidden="true" /> : null}
      {label || " "}
    </span>
  );
}

function SwitchPreview({
  args,
  onToggle,
}: {
  args: Record<string, ArgValue>;
  onToggle: () => void;
}) {
  const label = String(args.label ?? "");
  const checked = Boolean(args.checked);
  const disabled = Boolean(args.disabled);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      className={`sb-switch ${checked ? "is-on" : ""}`}
      onClick={onToggle}
    >
      <span className="sb-switch__track" aria-hidden="true">
        <span className="sb-switch__thumb" />
      </span>
      <span className="sb-switch__label">{label || " "}</span>
    </button>
  );
}

export function Workshop() {
  const [storyKey, setStoryKey] = useState("button/primary");
  const [args, setArgs] = useState<Record<string, ArgValue>>(
    () => workshopStories.find((s) => `${s.componentId}/${s.id}` === "button/primary")!.args,
  );
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [tab, setTab] = useState<InspectorTab>("controls");
  const [actions, setActions] = useState<ActionEntry[]>([]);
  const [copied, setCopied] = useState(false);
  const actionId = useRef(0);
  const copyTimer = useRef<number | null>(null);

  const story = useMemo<WorkshopStory>(
    () =>
      workshopStories.find((s) => `${s.componentId}/${s.id}` === storyKey) ?? workshopStories[0]!,
    [storyKey],
  );
  const component = useMemo<WorkshopComponent>(
    () => workshopComponents.find((c) => c.id === story.componentId) ?? workshopComponents[0]!,
    [story.componentId],
  );
  const source = useMemo(() => buildStorySource(component, story, args), [component, story, args]);
  const sourceHtml = useMemo(() => highlightCode(source, "ts"), [source]);
  const storyUrl = `localhost:6006/?path=/story/${component.id}--${story.id}`;

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  const selectStory = (next: WorkshopStory) => {
    const key = `${next.componentId}/${next.id}`;
    if (key === storyKey) return;
    setStoryKey(key);
    setArgs({ ...next.args });
    setActions([]);
    setTab("controls");
  };

  const setArg = (key: string, value: ArgValue) => {
    setArgs((prev) => ({ ...prev, [key]: value }));
  };

  const resetArgs = () => {
    setArgs({ ...story.args });
    setActions([]);
  };

  const logAction = (name: string, payload: string) => {
    actionId.current += 1;
    const now = new Date();
    const time = [now.getHours(), now.getMinutes(), now.getSeconds()]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
    setActions((prev) => [{ id: actionId.current, name, payload, time }, ...prev].slice(0, 6));
  };

  const handleCopySource = async () => {
    try {
      await copyText(source);
      setCopied(true);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const checks: CheckResult[] = useMemo(() => {
    const label = String(args.label ?? "").trim();
    const list: CheckResult[] = [
      {
        title: "可访问名称",
        detail: label ? `读屏器会读出「${label}」` : "组件缺少可读名称，读屏器无法说明用途",
        ok: label.length > 0,
      },
    ];

    if (component.id === "switch") {
      list.push({
        title: "对比度",
        detail: "轨道与滑块满足 WCAG AA 对比度",
        ok: true,
      });
      list.push({
        title: "状态语义",
        detail: `role="switch" 与 aria-checked="${Boolean(args.checked)}" 保持同步`,
        ok: true,
      });
    } else {
      list.push({
        title: "对比度",
        detail: "文字与底色满足 WCAG AA 对比度",
        ok: true,
      });
      if (component.id === "button") {
        const detail = args.loading
          ? "aria-busy 已标记，读屏器会播报加载状态"
          : args.disabled
            ? "原生 disabled 与视觉禁用态一致"
            : "原生 button，键盘可聚焦、回车可触发";
        list.push({ title: "语义与键盘", detail, ok: true });
      } else {
        list.push({
          title: "状态语义",
          detail: "内联徽章，只作补充说明，不抢读屏焦点",
          ok: true,
        });
      }
    }
    return list;
  }, [args, component.id]);

  const passed = checks.filter((c) => c.ok).length;
  const stageClass = `sb-stage__inner sb-stage__inner--${viewport}`;

  return (
    <div className="sb-window" id="workshop">
      <div className="sb-window__bar">
        <span className="sb-window__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="sb-window__title">
          <strong>storybook</strong>
          <span>/</span>
          <span>ui.atelier</span>
        </span>
        <span className="sb-window__url" title="当前故事的预览地址">
          {storyUrl}
        </span>
        <span className="sb-window__ver">v11.1.1</span>
      </div>

      <div className="sb-window__body">
        <aside className="sb-side" aria-label="故事索引">
          <div className="sb-side__head">
            <span className="mono-label">STORIES</span>
            <em>
              {workshopComponents.length} 个组件 · {workshopStories.length} 个故事
            </em>
          </div>
          <div className="sb-side__tree">
            {workshopComponents.map((comp) => {
              const stories = workshopStories.filter((s) => s.componentId === comp.id);
              return (
                <div className="sb-side__group" key={comp.id}>
                  <div className="sb-side__comp">
                    <span className="sb-side__symbol" aria-hidden="true">
                      {comp.symbol}
                    </span>
                    <span className="sb-side__compname">
                      {comp.name}
                      <em>{comp.cn}</em>
                    </span>
                    <span className="sb-side__count">{stories.length}</span>
                  </div>
                  <ul>
                    {stories.map((item) => {
                      const active = `${item.componentId}/${item.id}` === storyKey;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            className={`sb-side__story ${active ? "is-active" : ""}`}
                            aria-current={active ? "true" : undefined}
                            onClick={() => selectStory(item)}
                          >
                            <i className="sb-side__dot" aria-hidden="true" />
                            <span className="sb-side__storyname">{item.name}</span>
                            <span className="sb-side__storycn">{item.cnName}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
          <div className="sb-side__foot">
            <span className="sb-side__pulse" aria-hidden="true" />
            <span>
              测试通过 <strong>11 / 11</strong>
            </span>
          </div>
        </aside>

        <div className="sb-main">
          <div className="sb-toolbar">
            <span className="sb-crumb">
              <strong>{component.name}</strong>
              <span>/</span>
              <span>{story.name}</span>
            </span>
            <div className="sb-viewports" role="group" aria-label="预览视口">
              {(
                [
                  ["desktop", "桌面视口", DesktopIcon],
                  ["tablet", "平板视口", TabletIcon],
                  ["mobile", "手机视口", PhoneIcon],
                ] as const
              ).map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  className={viewport === id ? "is-active" : ""}
                  aria-pressed={viewport === id}
                  aria-label={label}
                  title={label}
                  onClick={() => setViewport(id)}
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          <div className="sb-stage">
            <div className={stageClass} data-viewport={viewport}>
              {component.id === "button" ? (
                <ButtonPreview
                  args={args}
                  onAction={() =>
                    logAction("onClick", `{ variant: "${args.variant}", size: "${args.size}" }`)
                  }
                />
              ) : null}
              {component.id === "badge" ? <BadgePreview args={args} /> : null}
              {component.id === "switch" ? (
                <SwitchPreview
                  args={args}
                  onToggle={() => {
                    const next = !args.checked;
                    setArg("checked", next);
                    logAction("onChange", `{ checked: ${next} }`);
                  }}
                />
              ) : null}
            </div>
            <span className="sb-stage__hint">Canvas · 点击舞台中的组件试试</span>
          </div>

          <div className="sb-source">
            <div className="sb-source__bar">
              <span className="sb-source__file">
                <i aria-hidden="true" />
                {component.name}.stories.ts
              </span>
              <span className="sb-source__meta">
                <span>实时源码</span>
                <button
                  type="button"
                  className="sb-source__copy"
                  onClick={handleCopySource}
                  aria-label={copied ? "已复制故事源码" : "复制故事源码"}
                >
                  {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                  <span aria-live="polite">{copied ? "已复制" : "复制"}</span>
                </button>
              </span>
            </div>
            <pre className="sb-source__pre" tabIndex={0} aria-label="当前故事源码">
              <code dangerouslySetInnerHTML={{ __html: sourceHtml }} />
            </pre>
          </div>
        </div>

        <aside className="sb-inspector" aria-label="检查面板">
          <div className="sb-tabs" role="tablist" aria-label="检查面板切换">
            <button
              type="button"
              role="tab"
              id="sb-tab-controls"
              aria-selected={tab === "controls"}
              aria-controls="sb-panel-controls"
              className={tab === "controls" ? "is-active" : ""}
              onClick={() => setTab("controls")}
            >
              Controls
            </button>
            <button
              type="button"
              role="tab"
              id="sb-tab-actions"
              aria-selected={tab === "actions"}
              aria-controls="sb-panel-actions"
              className={tab === "actions" ? "is-active" : ""}
              onClick={() => setTab("actions")}
            >
              Actions
              <i>{actions.length}</i>
            </button>
            <button
              type="button"
              role="tab"
              id="sb-tab-a11y"
              aria-selected={tab === "a11y"}
              aria-controls="sb-panel-a11y"
              className={tab === "a11y" ? "is-active" : ""}
              onClick={() => setTab("a11y")}
            >
              检验
              <i className={passed === checks.length ? "is-ok" : "is-bad"}>
                {passed === checks.length ? <CheckIcon size={10} /> : "!"}
              </i>
            </button>
          </div>

          {tab === "controls" ? (
            <div
              className="sb-panel"
              id="sb-panel-controls"
              role="tabpanel"
              aria-labelledby="sb-tab-controls"
            >
              <div className="sb-panel__head">
                <span className="mono-label">ARGS</span>
                <button type="button" className="sb-panel__reset" onClick={resetArgs}>
                  重置
                </button>
              </div>
              <div className="sb-fields">
                {component.fields.map((field) => {
                  const value = args[field.key];
                  if (field.kind === "text") {
                    return (
                      <label className="sb-field" key={field.key}>
                        <span className="sb-field__label">{field.label}</span>
                        <input
                          className="sb-field__input"
                          type="text"
                          value={String(value ?? "")}
                          onChange={(event) => setArg(field.key, event.target.value)}
                          placeholder={field.placeholder ?? "输入文案"}
                          spellCheck={false}
                        />
                      </label>
                    );
                  }
                  if (field.kind === "seg") {
                    return (
                      <div className="sb-field" key={field.key}>
                        <span className="sb-field__label">{field.label}</span>
                        <div className="sb-seg" role="group" aria-label={field.label}>
                          {field.options.map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              className={value === option.value ? "is-active" : ""}
                              aria-pressed={value === option.value}
                              onClick={() => setArg(field.key, option.value)}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  const checked = Boolean(value);
                  return (
                    <label className="sb-field sb-field--bool" key={field.key}>
                      <span className="sb-field__label">{field.label}</span>
                      <input
                        type="checkbox"
                        className="sb-check"
                        checked={checked}
                        onChange={(event) => setArg(field.key, event.target.checked)}
                      />
                      <span className="sb-check__box" aria-hidden="true">
                        {checked ? <CheckIcon size={12} /> : null}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          ) : null}

          {tab === "actions" ? (
            <div
              className="sb-panel"
              id="sb-panel-actions"
              role="tabpanel"
              aria-labelledby="sb-tab-actions"
            >
              <div className="sb-panel__head">
                <span className="mono-label">ACTIONS</span>
                {actions.length > 0 ? (
                  <button type="button" className="sb-panel__reset" onClick={() => setActions([])}>
                    清空
                  </button>
                ) : null}
              </div>
              {actions.length === 0 ? (
                <p className="sb-actions__empty">
                  还没有事件。切到舞台，点一下组件，这里会记下每一次回调与参数。
                </p>
              ) : (
                <div className="sb-actions__list" aria-live="polite">
                  {actions.map((entry) => (
                    <div className="sb-action" key={entry.id}>
                      <span className="sb-action__time">{entry.time}</span>
                      <div>
                        <strong>{entry.name}</strong>
                        <code>{entry.payload}</code>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : null}

          {tab === "a11y" ? (
            <div
              className="sb-panel"
              id="sb-panel-a11y"
              role="tabpanel"
              aria-labelledby="sb-tab-a11y"
            >
              <div className="sb-panel__head">
                <span className="mono-label">A11Y · AXE-CORE</span>
                <span
                  className={`sb-panel__tally ${passed === checks.length ? "is-ok" : "is-bad"}`}
                >
                  {passed} / {checks.length} 通过
                </span>
              </div>
              <ul className="sb-checks">
                {checks.map((check) => (
                  <li key={check.title} className={check.ok ? "is-ok" : "is-bad"}>
                    <span className="sb-checks__icon" aria-hidden="true">
                      {check.ok ? <CheckIcon size={12} /> : <CloseIcon size={12} />}
                    </span>
                    <div>
                      <strong>{check.title}</strong>
                      <p>{check.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="sb-panel__hint">
                把「文案」清空再回来看——没有可读名称的组件会在这一步被拦下。
              </p>
            </div>
          ) : null}
        </aside>
      </div>

      <div className="sb-window__status" aria-hidden="true">
        <span>
          <i className="is-ok" /> {component.name} · {story.name}
        </span>
        <span className="sb-window__status-args">
          {component.fields
            .slice(0, 2)
            .map((f) => `${f.key}=${formatArgValue(args[f.key] ?? "")}`)
            .join("  ·  ")}
        </span>
        <span className="sb-window__status-right">
          <span>React</span>
          <span>CSF 4</span>
        </span>
      </div>
    </div>
  );
}
