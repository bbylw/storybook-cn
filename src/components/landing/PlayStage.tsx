import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { useInView, useReducedMotion } from "../../lib/hooks";
import { CheckIcon, PlayIcon, ReplayIcon } from "../ui/Icons";

type Mode = "success" | "error";
type StepStatus = "idle" | "running" | "done";
type Result = null | "success" | "error";

const stepDefs: Record<Mode, { label: string; code: string }[]> = {
  success: [
    { label: "填写邮箱", code: 'await userEvent.type(email, "ada@studio.dev")' },
    { label: "填写密码", code: 'await userEvent.type(password, "lovelace-1843")' },
    { label: "点击登录", code: "await userEvent.click(signInButton)" },
    {
      label: "断言结果",
      code: 'await expect(status).toHaveTextContent("欢迎回来，Ada")',
    },
  ],
  error: [
    { label: "填写邮箱", code: 'await userEvent.type(email, "ada@studio.dev")' },
    { label: "填写密码", code: 'await userEvent.type(password, "wrong-password")' },
    { label: "点击登录", code: "await userEvent.click(signInButton)" },
    {
      label: "断言结果",
      code: 'await expect(alert).toHaveTextContent("密码不正确")',
    },
  ],
};

const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

const EMAIL = "ada@studio.dev";
const PASSWORD_OK = "lovelace-1843";
const PASSWORD_BAD = "wrong-password";

export function PlayStage({ variant = "landing" }: { variant?: "landing" | "doc" }) {
  const reduced = useReducedMotion();
  const { ref, entered } = useInView<HTMLDivElement>();
  const [mode, setMode] = useState<Mode>("success");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [phase, setPhase] = useState<"idle" | "submitting">("idle");
  const [result, setResult] = useState<Result>(null);
  const [steps, setSteps] = useState<StepStatus[]>(["idle", "idle", "idle", "idle"]);
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState("");
  const runToken = useRef(0);
  const autoRan = useRef(false);

  const defs = stepDefs[mode];

  const reset = useCallback(() => {
    runToken.current += 1;
    setEmail("");
    setPassword("");
    setPhase("idle");
    setResult(null);
    setSteps(["idle", "idle", "idle", "idle"]);
    setRunning(false);
    setElapsed("");
  }, []);

  useEffect(() => {
    return () => {
      runToken.current += 1;
    };
  }, []);

  const run = useCallback(async () => {
    const token = ++runToken.current;
    const alive = () => token === runToken.current;
    const started = performance.now();
    setEmail("");
    setPassword("");
    setResult(null);
    setPhase("idle");
    setSteps(["running", "idle", "idle", "idle"]);
    setElapsed("");

    if (reduced) {
      setEmail(EMAIL);
      setPassword(mode === "success" ? PASSWORD_OK : PASSWORD_BAD);
      setSteps(["done", "done", "done", "done"]);
      setResult(mode);
      setElapsed("0.0s");
      return;
    }

    setRunning(true);
    await sleep(240);
    if (!alive()) return;

    const typedEmail = EMAIL;
    for (let i = 1; i <= typedEmail.length; i += 1) {
      setEmail(typedEmail.slice(0, i));
      await sleep(26);
      if (!alive()) return;
    }
    setSteps(["done", "running", "idle", "idle"]);
    await sleep(140);
    if (!alive()) return;

    const typedPassword = mode === "success" ? PASSWORD_OK : PASSWORD_BAD;
    for (let i = 1; i <= typedPassword.length; i += 1) {
      setPassword(typedPassword.slice(0, i));
      await sleep(24);
      if (!alive()) return;
    }
    setSteps(["done", "done", "running", "idle"]);
    await sleep(160);
    if (!alive()) return;

    setPhase("submitting");
    await sleep(680);
    if (!alive()) return;

    setPhase("idle");
    setResult(mode);
    setSteps(["done", "done", "done", "running"]);
    await sleep(360);
    if (!alive()) return;

    setSteps(["done", "done", "done", "done"]);
    setRunning(false);
    const seconds = ((performance.now() - started) / 1000).toFixed(1);
    setElapsed(`${seconds}s`);
  }, [mode, reduced]);

  // Premier the play function the first time the stage scrolls into view.
  useEffect(() => {
    if (!entered || autoRan.current) return;
    autoRan.current = true;
    void run();
  }, [entered, run]);

  const cancelForEdit = () => {
    if (running || phase === "submitting") {
      runToken.current += 1;
      setRunning(false);
      setPhase("idle");
      setSteps(["idle", "idle", "idle", "idle"]);
      setElapsed("");
    }
  };

  const handleEdit = (setter: (value: string) => void) => (value: string) => {
    cancelForEdit();
    setter(value);
    if (!running) {
      setResult(null);
      setSteps(["idle", "idle", "idle", "idle"]);
      setElapsed("");
    }
  };

  const switchMode = (next: Mode) => {
    if (next === mode) return;
    setMode(next);
    reset();
  };

  const manualSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (phase === "submitting" || running) return;
    const token = ++runToken.current;
    setResult(null);
    setPhase("submitting");
    await sleep(reduced ? 0 : 600);
    if (token !== runToken.current) return;
    setPhase("idle");
    setResult(mode);
  };

  const finished = steps.every((s) => s === "done") && result !== null;
  const busy = running || phase === "submitting";
  const statusLabel = running ? "运行中" : finished ? "通过" : "待运行";

  return (
    <div
      className={`play-stage ${variant === "doc" ? "play-stage--doc" : ""}`.trim()}
      ref={ref}
      aria-label="play 函数交互演示"
    >
      <div className="play-canvas">
        <div className="play-canvas__bar">
          <span className="play-canvas__file">
            <i aria-hidden="true" />
            WelcomeForm.stories.ts
          </span>
          <span className="play-canvas__crumb">Canvas / Success</span>
        </div>

        <div className="play-formwrap">
          <form className="play-form" onSubmit={manualSubmit} noValidate>
            <div className="play-form__head">
              <h3>欢迎回来</h3>
              <p>登录以继续你的工坊</p>
            </div>

            <label className="play-field">
              <span>邮箱</span>
              <input
                type="email"
                value={email}
                onChange={(event) => handleEdit(setEmail)(event.target.value)}
                placeholder="you@studio.dev"
                autoComplete="off"
                spellCheck={false}
              />
            </label>

            <label className="play-field">
              <span>密码</span>
              <input
                type="password"
                value={password}
                onChange={(event) => handleEdit(setPassword)(event.target.value)}
                placeholder="至少 8 位"
                autoComplete="off"
              />
            </label>

            <div className="play-form__row">
              <label className="sb-field sb-field--bool play-remember">
                <input
                  type="checkbox"
                  className="sb-check"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                />
                <span className="sb-check__box" aria-hidden="true">
                  {remember ? <CheckIcon size={12} /> : null}
                </span>
                <span className="sb-field__label">记住这台设备</span>
              </label>
            </div>

            <button className="play-submit" type="submit" disabled={busy && phase === "submitting"}>
              {phase === "submitting" ? <span className="sb-btn__spin" aria-hidden="true" /> : null}
              {phase === "submitting" ? "正在登录" : "登录"}
            </button>

            <div
              className={`play-banner ${result ? `play-banner--${result}` : ""}`.trim()}
              role={result === "error" ? "alert" : "status"}
              aria-live="polite"
            >
              {result === "success" ? (
                <>
                  <strong>欢迎回来，Ada</strong>
                  <span>登录成功，正在进入你的工作台。</span>
                </>
              ) : result === "error" ? (
                <>
                  <strong>密码不正确</strong>
                  <span>还可尝试 2 次，或重设密码后再试。</span>
                </>
              ) : (
                <span className="play-banner__idle">
                  {running ? "play 正在操作表单…" : "也可以直接输入，或点「重播 play」看剧本。"}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="play-script">
        <div className="play-script__top">
          <span className="mono-label">PLAY 剧本</span>
          <div className="play-modes" role="group" aria-label="选择剧本路径">
            <button
              type="button"
              className={mode === "success" ? "is-active" : ""}
              aria-pressed={mode === "success"}
              onClick={() => switchMode("success")}
            >
              正常路径
            </button>
            <button
              type="button"
              className={mode === "error" ? "is-active" : ""}
              aria-pressed={mode === "error"}
              onClick={() => switchMode("error")}
            >
              错误路径
            </button>
          </div>
        </div>

        <ol className="play-steps">
          {defs.map((def, index) => {
            const state = steps[index] ?? "idle";
            return (
              <li key={def.code} className={`play-step is-${state}`}>
                <span className="play-step__mark" aria-hidden="true">
                  {state === "done" ? <CheckIcon size={12} /> : index + 1}
                </span>
                <div className="play-step__body">
                  <span className="play-step__label">{def.label}</span>
                  <code>{def.code}</code>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="play-script__foot">
          <button type="button" className="play-run" onClick={() => void run()} aria-busy={running}>
            {running ? <ReplayIcon size={15} className="is-spinning" /> : <PlayIcon size={13} />}
            {running ? "运行中" : "重播 play"}
          </button>
          <span className={`play-status ${finished ? "is-pass" : busy ? "is-busy" : ""}`}>
            {statusLabel}
            {finished ? ` · 4 步 · ${elapsed}` : running ? " · 正在回放" : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
