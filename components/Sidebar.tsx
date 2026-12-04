import { tree, containsRoute, type NavNode } from '../lib/docs';
function NavBranch({node, active}: {node: NavNode; active: string}) {
  const link = node.route ? <a href={node.route} aria-current={node.route === active ? 'page' : undefined}>{node.title}</a> : <span>{node.title}</span>;
  return node.children.length ? <details open={containsRoute(node, active) || undefined}><summary>{link}</summary><div className="nav-children">{node.children.map((child,i) => <NavBranch key={child.route || child.title+i} node={child} active={active}/>)}</div></details> : <div className="nav-leaf">{link}</div>;
}
export function Sidebar({active}: {active: string}) {
  return <aside className="sidebar"><details className="mobile-sidebar" open><summary>Documentation menu</summary><nav aria-label="Documentation navigation"><div className="eyebrow">Documentation / 0.3.0</div><div className="nav-leaf"><a href="/learn" aria-current={active==='/learn'?'page':undefined}>Overview</a></div>{tree.map((node,i) => <NavBranch key={node.route || node.title+i} node={node} active={active}/>)}</nav></details></aside>;
}
