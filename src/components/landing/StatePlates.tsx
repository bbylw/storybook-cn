import { CheckIcon } from "../ui/Icons";

type PlateState = "default" | "loading" | "selected" | "error" | "empty" | "dark";

const plates: {
  no: string;
  latin: string;
  cn: string;
  state: PlateState;
  args: string;
  caption: string;
}[] = [
  {
    no: "A",
    latin: "DEFAULT",
    cn: "默认",
    state: "default",
    args: '{ state: "default" }',
    caption: "首屏主推的方案卡片，价格与主操作一眼可见",
  },
  {
    no: "B",
    latin: "LOADING",
    cn: "加载中",
    state: "loading",
    args: '{ state: "loading" }',
    caption: "提交后的等待态，用骨架条占住布局不跳动",
  },
  {
    no: "C",
    latin: "SELECTED",
    cn: "已选中",
    state: "selected",
    args: '{ state: "selected" }',
    caption: "当前方案的高亮边框与确认标记",
  },
  {
    no: "D",
    latin: "ERROR",
    cn: "异常",
    state: "error",
    args: '{ state: "error" }',
    caption: "支付方式失效时，给出原因与下一步动作",
  },
  {
    no: "E",
    latin: "EMPTY",
    cn: "空状态",
    state: "empty",
    args: '{ state: "empty" }',
    caption: "还没有订阅时，用引导替代一片空白",
  },
  {
    no: "F",
    latin: "DARK",
    cn: "深色",
    state: "dark",
    args: '{ theme: "dark" }',
    caption: "同一张卡片放在深色主题下的对照",
  },
];

function PlanCard({ state }: { state: PlateState }) {
  return (
    <div className={`plan-card plan-card--${state}`}>
      <div className="plan-card__top">
        <span className="plan-card__eyebrow">TEAM PLAN</span>
        {state === "selected" ? (
          <span className="plan-card__flag plan-card__flag--ok">
            <CheckIcon size={11} /> 已选
          </span>
        ) : null}
        {state === "error" ? (
          <span className="plan-card__flag plan-card__flag--bad">异常</span>
        ) : null}
        {state === "loading" ? <span className="plan-card__flag">处理中</span> : null}
        {state === "default" || state === "dark" || state === "empty" ? (
          <span className="plan-card__flag">推荐</span>
        ) : null}
      </div>

      {state === "empty" ? (
        <div className="plan-card__empty">
          <strong>还没有订阅</strong>
          <span>选一个方案，把团队的发布流程跑起来</span>
          <i className="plan-card__ghostbtn">浏览方案</i>
        </div>
      ) : (
        <>
          <div className="plan-card__name">团队版</div>
          {state === "loading" ? (
            <div className="plan-card__skels" aria-hidden="true">
              <i style={{ width: "42%" }} />
              <i style={{ width: "68%" }} />
            </div>
          ) : (
            <>
              <div className="plan-card__price">
                <span>¥</span>128<i>/ 月</i>
              </div>
              <div className="plan-card__meta">24 席 · 无限项目 · 变更审阅</div>
            </>
          )}
          {state === "error" ? (
            <div className="plan-card__alert">支付方式已失效，请更新卡片后重试。</div>
          ) : null}
          <div className="plan-card__cta">
            {state === "loading" ? (
              <span className="plan-card__btn plan-card__btn--solid">
                <i className="plan-card__spin" aria-hidden="true" /> 处理中
              </span>
            ) : state === "selected" ? (
              <span className="plan-card__btn plan-card__btn--quiet">
                <CheckIcon size={12} /> 当前方案
              </span>
            ) : state === "error" ? (
              <span className="plan-card__btn plan-card__btn--solid">更新卡片</span>
            ) : (
              <span className="plan-card__btn plan-card__btn--solid">开始试用</span>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export function StatePlates() {
  return (
    <div className="plates">
      {plates.map((plate) => (
        <article className="plate" key={plate.no}>
          <header className="plate__head">
            <span className="plate__no">{plate.no}</span>
            <div className="plate__names">
              <span className="plate__latin">{plate.latin}</span>
              <span className="plate__cn">{plate.cn}</span>
            </div>
          </header>
          <div className="plate__stage">
            <PlanCard state={plate.state} />
          </div>
          <footer className="plate__foot">
            <code>{plate.args}</code>
            <p>{plate.caption}</p>
          </footer>
        </article>
      ))}
    </div>
  );
}
