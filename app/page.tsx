import { sections } from '../lib/docs';

export default function Home() {
  return (
    <main id="main" className="home">
      <div className="home-intro">
        <section>
          <div className="eyebrow">Open-source game engine · Written in Zig</div>
          <h1>Build games.<br />Make them your own.</h1>
          <p className="lead">Zengy is a modular, headless-first game engine built as a native Zig SDK. Choose the capabilities your game needs and compose them with Zig Build.</p>
          <div className="actions">
            <a className="primary" href="/learn/getting-started/installation">Get started →</a>
            <a className="secondary" href="/learn">Read the documentation</a>
          </div>
        </section>
        <section className="quickstart">
          <div className="eyebrow">01 / Quick start</div>
          <h2>Your first project</h2>
          <div className="code-block">
            <div className="code-toolbar"><span>terminal</span><button type="button" data-copy>Copy</button></div>
            <pre><code><span className="nb">zig</span> init{ '\n' }<span className="nb">zig</span> build run</code></pre>
          </div>
          <p>Use an immutable Zengy release archive after selecting a compatible SDK version. <a href="/learn/getting-started/installation">Installation guide ↗</a></p>
        </section>
      </div>
      <div className="status-line"><span className="status-dot" /> Zig-first SDK documentation <a href="/learn/migration/0.3-to-0.4">Migrating from 0.3 →</a></div>
      <section className="home-index">
        <div className="eyebrow">02 / Documentation</div>
        <h2>Find your way around.</h2>
        <div className="section-list">{sections.map(s => <a href={s.path} key={s.path}><strong>{s.title}</strong><span>{s.description}</span><span className="arrow">→</span></a>)}</div>
      </section>
      <section className="home-notes">
        <div><div className="eyebrow">03 / SDK</div><h2>One SDK, explicit choices.</h2><p>Games are regular Zig projects. Headless simulation works without graphics hardware; desktop, physics, scripting, and UI providers are optional extensions.</p><a href="/learn/reference/sdk">Explore the SDK →</a></div>
        <div><div className="eyebrow">Project-owned builds</div><p>Zig Build resolves dependencies and builds, runs, tests, and packages each game. The project controls its module composition.</p><a href="/learn/packages">Explore packages →</a></div>
      </section>
      <footer>Zengy · <a href="https://github.com/zengyengine/zengy">Source on GitHub</a> · <a href="/learn/contributing">Contributing</a></footer>
    </main>
  );
}
