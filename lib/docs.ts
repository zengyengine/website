import pageData from '../generated/pages.json';
import navigation from '../generated/navigation.json';

export type Heading = { id: string; title: string; level: number };
export type Doc = { title: string; path: string; route: string; html: string; headings: Heading[] };
export type NavNode = { title: string; route: string | null; children: NavNode[] };
export const pages = pageData as Record<string, Doc>;
export const tree = navigation.tree as NavNode[];
export const order = navigation.order;
// Markdown source for this manual lives in the website repository.
export const sourceBase = 'https://github.com/zengyengine/website/blob/main/content/';
export const sections = [
  { title: 'Getting started', path: '/learn/getting-started', description: 'Install the tools and build your first game.' },
  { title: 'Learn Zengy', path: '/learn/guide', description: 'Explore the SDK, game systems and scripting.' },
  { title: 'Migration', path: '/learn/migration', description: 'Move an existing 0.3 project to the Zig-first SDK.' },
  { title: '0.3 CLI archive', path: '/learn/0.3', description: 'Reference for existing managed projects.' },
  { title: 'Packages', path: '/learn/packages', description: 'Use and create reusable integrations.' },
  { title: 'Examples', path: '/learn/examples', description: 'Experiments, exercises and sample projects.' },
  { title: 'API reference', path: '/learn/reference', description: 'Look up public Zig SDK entrypoints.' },
  { title: 'Contributing', path: '/learn/contributing', description: 'Build, test and contribute to the engine.' },
];
export function containsRoute(node: NavNode, route: string): boolean {
  return node.route === route || node.children.some(child => containsRoute(child, route));
}
