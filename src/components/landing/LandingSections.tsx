import { AgentWorkflow } from "./AgentWorkflow";
import { DocsAndTests } from "./DocsAndTests";
import { FrameworkIndex } from "./FrameworkIndex";
import { PlayStage } from "./PlayStage";
import { QuickStart } from "./QuickStart";
import { StatePlates } from "./StatePlates";

function SectionHead({
  no,
  latin,
  title,
  lede,
}: {
  no: string;
  latin: string;
  title: React.ReactNode;
  lede: string;
}) {
  return (
    <header className="sec-head">
      <div className="sec-head__rule" aria-hidden="true">
        <i />
        <span />
      </div>
      <div className="sec-head__grid">
        <div className="sec-head__index">
          <span className="sec-head__no">{no}</span>
          <span className="mono-label">{latin}</span>
        </div>
        <h2 className="sec-head__title">{title}</h2>
        <p className="sec-head__lede">{lede}</p>
      </div>
    </header>
  );
}

export function LandingSections() {
  return (
    <>
      <section className="section section--stories" id="stories">
        <div className="container">
          <SectionHead
            no="01"
            latin="STORIES"
            title={
              <>
                一个组件，
                <br />
                不止<em>一种人生</em>。
              </>
            }
            lede="同一个按钮，可能是发布的主操作，也可能是次要选项，或是加载中、已选中、出错的那一刻。把每个状态写成一条 story，界面就不再靠口头描述，而有了可以打开、测试、讨论的具体样子。"
          />
          <StatePlates />
          <p className="section-caption">
            <span className="mono-label">FIG. 01</span>
            同一张订阅卡片，六种状态、六条 story。每条都有自己的 URL、控件面板与测试入口。
          </p>
        </div>
      </section>

      <section className="section section--play" id="play">
        <div className="container">
          <SectionHead
            no="02"
            latin="PLAY FUNCTION"
            title={
              <>
                点下去之后，
                <br />
                故事才<em>刚开始演</em>。
              </>
            }
            lede="真实界面从不静止。play 函数在故事渲染后接管舞台：填表、点击、等待响应、断言结果——把一段交互流程写成可以重播、可以调试，也能在 CI 里自动执行的剧本。"
          />
          <div className="play-layout">
            <PlayStage />
            <div className="play-notes">
              <div className="play-note">
                <span className="mono-label">CANVAS</span>
                <h3>像测试一样定位元素</h3>
                <p>
                  <code>canvas.getByLabelText</code>{" "}
                  只在当前故事的作用域里查询，同一个页面跑十条故事也不会互相干扰。
                </p>
              </div>
              <div className="play-note">
                <span className="mono-label">INTERACTIONS</span>
                <h3>每一步都被记录</h3>
                <p>
                  <code>userEvent</code> 的每次输入与点击都会出现在 Interactions
                  面板，失败时逐步回放，不必猜是哪一步断了。
                </p>
              </div>
              <div className="play-note">
                <span className="mono-label">EXPECT</span>
                <h3>两条路径都算数</h3>
                <p>
                  正常登录和密码错误同样值得被验证。故事跑在真实浏览器里，断言写在剧本里，回归就留在每次提交里。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--agents" id="agents">
        <div className="container">
          <SectionHead
            no="03"
            latin="AGENT EXPERIENCE"
            title={
              <>
                让 Agent 先看懂，
                <br />再<em>动手</em>。
              </>
            }
            lede="Storybook 11 把同一间工坊向 coding agent 敞开：四个官方技能、一组不用打开界面的 headless 工具，以及只展示变更的审阅页。先查现有组件，再写故事、跑浏览器测试，最后把改动摊开给人看。"
          />
          <AgentWorkflow />

          <div className="agent-stats">
            <div className="agent-stat">
              <strong>29%</strong>
              <span>安装包体积更小</span>
              <em>对比 Storybook 10</em>
            </div>
            <div className="agent-stat">
              <strong>19×</strong>
              <span>上下文读取更快</span>
              <em>官方发布说明</em>
            </div>
            <div className="agent-stat">
              <strong>
                ~4<small>%</small> vs 8<small>%</small>
              </strong>
              <span>组件复用错误率</span>
              <em>650 次运行基准 · 有技能 vs 无技能</em>
            </div>
            <div className="agent-stat">
              <strong>4</strong>
              <span>官方 Agent 技能</span>
              <em>随初始化自动安装</em>
            </div>
          </div>
          <p className="section-caption section-caption--right">
            <span className="mono-label">SOURCE</span>
            数据引自 Storybook 11 发布说明与官方基准；基准结果为团队自测，不同项目会有差异。
          </p>
        </div>
      </section>

      <section className="section section--docs" id="docs">
        <div className="container">
          <SectionHead
            no="04"
            latin="DOCS & TESTS"
            title={
              <>
                写一次故事，
                <br />
                文档与测试<em>都有了</em>。
              </>
            }
            lede="AutoDocs 读取 meta、args 与 argTypes，把故事排成可读的手册页；同一批故事又能在 Vitest 浏览器模式里作为组件测试、交互测试与可访问性审计运行。没有第二份需要同步的文档。"
          />
          <DocsAndTests />
        </div>
      </section>

      <section className="section section--stack" id="stack">
        <div className="container">
          <SectionHead
            no="05"
            latin="ECOSYSTEM"
            title={
              <>
                主流框架，
                <br />
                <em>一视同仁</em>。
              </>
            }
            lede="12 个官方框架覆盖 React、Vue、Angular、Svelte、Web Components、Preact、HTML 与 React Native；Astro、Nuxt 与 SolidJS 由社区维护。点一下任意框架，复制它对应的配置包。"
          />
          <FrameworkIndex />
        </div>
      </section>

      <section className="section section--start" id="start">
        <div className="container">
          <SectionHead
            no="06"
            latin="QUICK START"
            title={
              <>
                三步，
                <br />
                把工坊<em>开起来</em>。
              </>
            }
            lede="不需要重构现有项目。一条命令识别框架、生成配置与示例故事，然后就可以开始写下你的第一个状态。"
          />
          <QuickStart />
        </div>
      </section>
    </>
  );
}
