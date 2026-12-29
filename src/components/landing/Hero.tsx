import { Link } from "../../lib/router";
import { Workshop } from "./Workshop";

export function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__copy">
          <div className="hero__eyebrow">
            <span className="hero__dot" aria-hidden="true" />
            <span className="mono-label">STORYBOOK 11.1</span>
            <span className="hero__sep" aria-hidden="true" />
            <span>人机共用的 UI 工坊</span>
          </div>

          <h1 className="hero__title">
            <span className="hero__line">
              把 <em className="hero__italic">UI</em> 拆开，
            </span>
            <span className="hero__line">
              看见<em className="hero__accent">每一种状态</em>。
            </span>
          </h1>

          <p className="hero__lede">
            Storybook
            是构建、测试与记录界面组件的工坊。把组件放进独立舞台，把边界场景写成故事，让设计师、工程师与
            coding agent 围绕同一份真实界面协作。
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary btn--lg" href="#start">
              开始构建
            </a>
            <Link className="btn btn--ghost btn--lg" to="/docs">
              打开手册
            </Link>
          </div>

          <dl className="hero__stats">
            <div>
              <dt>最新版本</dt>
              <dd>v11.1.1</dd>
            </div>
            <div>
              <dt>GitHub Stars</dt>
              <dd>92k+</dd>
            </div>
            <div>
              <dt>每周 npm 下载</dt>
              <dd>3,439 万</dd>
            </div>
            <div>
              <dt>官方框架</dt>
              <dd>12</dd>
            </div>
          </dl>
        </div>

        <div className="hero__stage">
          <div className="hero__stagehead">
            <span className="hero__live">
              <i aria-hidden="true" />
              LIVE
            </span>
            <p>不是截图：切换左侧 Story、改右侧 Controls，舞台与源码会一起变。</p>
          </div>
          <Workshop />
        </div>
      </div>
    </section>
  );
}
