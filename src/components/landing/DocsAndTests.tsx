import { CheckIcon, SparkIcon } from "../ui/Icons";

const propRows = [
  ["variant", '"solid" | "outline" | "ghost"', "solid", "按钮的语气，决定填充与描边"],
  ["size", '"sm" | "md" | "lg"', "md", "三档高度，跟随所在版面"],
  ["loading", "boolean", "false", "展示加载指示，并标记 aria-busy"],
  ["disabled", "boolean", "false", "禁用后不可聚焦、不可触发"],
];

const tests = [
  {
    no: "01",
    name: "渲染测试",
    latin: "RENDER",
    desc: "每个 story 跑一遍挂载，空白、报错、崩溃都会被立刻发现。",
    tool: "Vitest · browser mode",
  },
  {
    no: "02",
    name: "交互测试",
    latin: "INTERACTION",
    desc: "play 函数点击、输入、等待并断言，把一段流程变成可重播的测试。",
    tool: "userEvent · expect",
  },
  {
    no: "03",
    name: "可访问性",
    latin: "A11Y",
    desc: "axe-core 对照 WCAG 规则审计 DOM，对比度、角色与名称一处不漏。",
    tool: "@storybook/addon-a11y",
  },
  {
    no: "04",
    name: "视觉测试",
    latin: "VISUAL",
    desc: "逐像素比对每次提交的截图，意外变化在上线前被拦下。",
    tool: "Chromatic",
  },
];

export function DocsAndTests() {
  return (
    <div className="docstests">
      <div className="autodoc">
        <div className="autodoc__bar">
          <span className="autodoc__file">
            <i aria-hidden="true" />
            Button / Docs
          </span>
          <span className="autodoc__tag">AutoDocs</span>
        </div>

        <div className="autodoc__sheet">
          <header className="autodoc__head">
            <div>
              <span className="mono-label">COMPONENTS / 基础</span>
              <h3>
                Button <em>按钮</em>
              </h3>
            </div>
            <span className="autodoc__pageno">p. 04</span>
          </header>
          <p className="autodoc__desc">
            主要操作按钮。三种语气、三种尺寸，加载与禁用状态都可以在控件面板里实时改写。
          </p>

          <div className="autodoc__canvas" aria-hidden="true">
            <span className="autodoc__canvaslabel">PRIMARY · 实时预览</span>
            <div className="autodoc__btn sb-btn sb-btn--solid sb-btn--md">
              <span>开始构建</span>
              <SparkIcon size={13} />
            </div>
            <span className="autodoc__hint">点击右上角「在 Storybook 中打开」可继续调试</span>
          </div>

          <div className="autodoc__controls" aria-hidden="true">
            <div className="autodoc__control">
              <span>variant</span>
              <div className="autodoc__seg">
                <b>solid</b>
                <i>outline</i>
                <i>ghost</i>
              </div>
            </div>
            <div className="autodoc__control">
              <span>size</span>
              <div className="autodoc__seg">
                <i>sm</i>
                <b>md</b>
                <i>lg</i>
              </div>
            </div>
            <div className="autodoc__control">
              <span>loading</span>
              <div className="autodoc__toggle">
                <i />
              </div>
            </div>
          </div>

          <div className="autodoc__props">
            <div className="autodoc__propshead">
              <span>属性</span>
              <span>类型</span>
              <span>默认</span>
              <span>说明</span>
            </div>
            {propRows.map((row) => (
              <div className="autodoc__prop" key={row[0]}>
                <code>{row[0]}</code>
                <code>{row[1]}</code>
                <code>{row[2]}</code>
                <span>{row[3]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="testboard">
        <div className="testterm">
          <div className="testterm__bar">
            <span className="mono-label">TEST RUN · VITEST BROWSER</span>
            <span className="testterm__state">
              <CheckIcon size={11} /> passed
            </span>
          </div>
          <div className="testterm__score">
            <strong>48</strong>
            <span>
              passed
              <em>6 files · 1.9s</em>
            </span>
          </div>
          <ul className="testterm__lines">
            <li>
              <CheckIcon size={12} />
              <span>48 stories 渲染通过，零控制台报错</span>
              <code>0.8s</code>
            </li>
            <li>
              <CheckIcon size={12} />
              <span>12 个 interaction test，play 全部断言成功</span>
              <code>1.1s</code>
            </li>
            <li>
              <CheckIcon size={12} />
              <span>0 项可访问性违规，覆盖 48 个故事</span>
              <code>axe-core</code>
            </li>
          </ul>
        </div>

        <div className="testlist">
          {tests.map((test) => (
            <article className="testrow" key={test.no}>
              <span className="testrow__no">{test.no}</span>
              <div className="testrow__main">
                <div className="testrow__title">
                  <strong>{test.name}</strong>
                  <em>{test.latin}</em>
                </div>
                <p>{test.desc}</p>
                <span className="testrow__tool">{test.tool}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
