import pageData from '../generated/pages.json';
import navigation from '../generated/navigation.json';

export type Heading = { id: string; title: string; level: number };
export type Doc = { title: string; path: string; route: string; html: string; headings: Heading[] };
export type NavNode = { title: string; route: string | null; children: NavNode[] };
export const pages = pageData as Record<string, Doc>;
export const tree = navigation.tree as NavNode[];
export const order = navigation.order;
// This snapshot predates the repository transfer. Its source commit remains in
// the original repository, so keep the historical link.
export const sourceBase = 'https://github.com/zengyengine/zengy/blob/1ca549efea4f577a7674b0d8fa34eb70ef8459d5/';
export const sections = [
  { title: 'Getting started', path: '/learn/getting-started', description: 'Install the tools and build your first game.' },
  { title: 'Learn Zengy', path: '/learn/guide', description: 'Explore the SDK, game systems and scripting.' },
  { title: 'CLI reference', path: '/learn/cli', description: 'Commands and project configuration.' },
  { title: 'Packages', path: '/learn/packages', description: 'Use and create reusable integrations.' },
  { title: 'Examples', path: '/learn/examples', description: 'Experiments, exercises and sample projects.' },
  { title: 'API reference', path: '/learn/reference', description: 'Look up public Zig SDK entrypoints.' },
  { title: 'Contributing', path: '/learn/contributing', description: 'Build, test and contribute to the engine.' },
];
export function containsRoute(node: NavNode, route: string): boolean {
  return node.route === route || node.children.some(child => containsRoute(child, route));
}
