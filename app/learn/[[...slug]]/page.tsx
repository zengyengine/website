import { notFound } from 'next/navigation';
import { pages, order, sourceBase } from '../../../lib/docs';
import { Sidebar } from '../../../components/Sidebar';
type Props = { params: Promise<{ slug?: string[] }> };
function routeFor(slug?: string[]) {
  return '/learn' + (slug?.length ? '/' + slug.join('/') : '');
}
export function generateStaticParams() {
  return order.map((route) => ({
    slug: route === '/learn' ? [] : route.slice('/learn/'.length).split('/'),
  }));
}
export async function generateMetadata({ params }: Props) {
  const page = pages[routeFor((await params).slug)];
  return { title: page?.title ?? 'Page not found' };
}
export default async function LearnPage({ params }: Props) {
  const route = routeFor((await params).slug);
  const page = pages[route];
  if (!page) notFound();
  const index = order.indexOf(route);
  const previous = pages[order[index - 1]],
    next = pages[order[index + 1]];
  return (
    <div className="docs-layout">
      <Sidebar active={route} />
      <main id="main" className="doc-main">
        <div className="breadcrumb">
          <a href="/learn">Learn</a>
          {route !== '/learn' && <> / {page.title}</>}
        </div>
        <article
          className="prose"
          dangerouslySetInnerHTML={{ __html: page.html }}
        />
        <div className="doc-source">
          <a href={sourceBase + page.path}>View this Markdown on GitHub ↗</a>
          <span>Source: 1ca549e</span>
        </div>
        <nav className="pager" aria-label="Page navigation">
          {previous && (
            <a href={previous.route}>
              <small>← Previous</small>
              {previous.title}
            </a>
          )}
          {next && (
            <a href={next.route}>
              <small>Next →</small>
              {next.title}
            </a>
          )}
        </nav>
      </main>
      <aside className="toc">
        <div className="eyebrow">On this page</div>
        <nav aria-label="On this page">
          {page.headings.length ? (
            page.headings.map((h) => (
              <a
                key={h.id}
                className={h.level > 2 ? 'nested' : ''}
                href={'#' + h.id}
              >
                {h.title}
              </a>
            ))
          ) : (
            <span className="muted">No subsections</span>
          )}
        </nav>
        <div className="toc-bottom">
          <a href={sourceBase + page.path}>Source on GitHub ↗</a>
        </div>
      </aside>
    </div>
  );
}
