import { Controls } from './Controls';
export function Header() {
  return <header className="site-header"><div className="header-inner">
    <a className="brand" href="/" aria-label="Zengy home"><span className="logo" aria-hidden="true"/>Zengy</a>
    <nav className="main-nav" aria-label="Main navigation"><a href="/learn">Learn</a><a href="/learn/examples">Examples</a><a href="/learn/packages">Packages</a><a href="/learn/reference">API</a><a href="https://github.com/zengyengine/zengy">GitHub ↗</a></nav>
    <Controls/>
  </div></header>;
}
