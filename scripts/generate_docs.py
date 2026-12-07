from pathlib import Path
from collections import defaultdict
from urllib.parse import urlsplit, unquote, quote
import json, re, posixpath, html
import mistune
from bs4 import BeautifulSoup
from pygments import highlight
from pygments.lexers import get_lexer_by_name
from pygments.formatters import HtmlFormatter
from pygments.util import ClassNotFound

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'content'
BASE = 'https://github.com/zengyengine/zengy/blob/main/'
files = {p.relative_to(SOURCE).as_posix(): p for p in SOURCE.rglob('*.md')}

PACKAGE_OWNERS = {
    'packages/character/': 'character',
    'packages/navigation/': 'navigation',
    'packages/physics/jolt/': 'physics-jolt',
    'packages/scripting/python/': 'scripting-python',
    'packages/ui/markup/': 'ui-markup',
    'packages/remote/': 'remote',
}

def source_url(target):
    for prefix, owner in PACKAGE_OWNERS.items():
        if target.startswith(prefix):
            return f'https://github.com/zengyengine/{owner}/blob/main/' + quote(target[len(prefix):], safe='/')
    return BASE + quote(target, safe='/')


def route(path):
    prefix = '/learn/' if path.startswith('docs/') else '/learn/source/'
    path = path.removeprefix('docs/')
    path = path.removesuffix('.md')
    if path == 'README': return prefix.rstrip('/')
    if path.startswith('learn/') and prefix == '/learn/': path = 'guide/' + path[6:]
    return (prefix + path.removesuffix('/README')).lower()

routes = {p: route(p) for p in files}
assert len(set(routes.values())) == len(routes), 'Duplicate routes'

def slug(text):
    return re.sub(r'[^\w\- ]', '', text.lower()).replace(' ', '-') or 'section'

class Renderer(mistune.HTMLRenderer):
    def block_code(self, code, info=None):
        lang = (info or 'text').split()[0]
        try: lexer = get_lexer_by_name(lang if lang != 'sh' else 'bash', stripnl=False, ensurenl=False)
        except ClassNotFound: lexer = get_lexer_by_name('text', stripnl=False, ensurenl=False)
        rendered = highlight(code, lexer, HtmlFormatter(nowrap=True))
        return f'<div class="code-block"><div class="code-toolbar"><span>{html.escape(lang)}</span><button type="button" data-copy>Copy</button></div><pre><code>{rendered}</code></pre></div>\n'

md = mistune.create_markdown(renderer=Renderer(escape=True), plugins=['table','strikethrough','task_lists'])
pages = {}; fallback = []; headings_by_route = {}; link_order = defaultdict(list)
for path, file in sorted(files.items()):
    raw = file.read_text(encoding='utf-8')
    soup = BeautifulSoup(md(raw), 'html.parser')
    h1 = soup.find('h1'); title = h1.get_text(' ', strip=True) if h1 else file.stem
    seen = defaultdict(int); headings = []
    for h in soup.find_all(re.compile(r'^h[1-6]$')):
        text = h.get_text(' ', strip=True); key = slug(text); i = seen[key]; seen[key] += 1
        h['id'] = key if not i else f'{key}-{i}'
        if h.name != 'h1': headings.append({'id':h['id'],'title':text,'level':int(h.name[1])})
    headings_by_route[routes[path]] = {h['id'] for h in soup.find_all(re.compile(r'^h[1-6]$'))}
    for a in soup.find_all('a', href=True):
        href = a['href']; u = urlsplit(href)
        if u.scheme or u.netloc or not u.path: continue
        target = posixpath.normpath(posixpath.join(posixpath.dirname(path), unquote(u.path))) if not u.path.startswith('/') else u.path.lstrip('/')
        if target not in files and target.rstrip('/')+'/README.md' in files: target = target.rstrip('/')+'/README.md'
        if target in files:
            a['href'] = routes[target] + ('#'+u.fragment if u.fragment else '')
            link_order[path].append(target)
        else:
            a['href'] = source_url(target) + ('#'+u.fragment if u.fragment else '')
            fallback.append({'from':path,'target':target})
    for table in soup.find_all('table'):
        wrapper = soup.new_tag('div', attrs={'class':'table-scroll'}); table.wrap(wrapper)
    pages[routes[path]] = {'title':title,'path':path,'route':routes[path],'html':str(soup),'headings':headings,'text':soup.get_text(' ',strip=True)}

# Preserve the order of each section's index; append unlisted children alphabetically.
def build_tree(prefix, route_prefix):
    current = prefix+'README.md'
    children = defaultdict(list)
    for p in files:
        if p.startswith(prefix) and p != current:
            remainder = p[len(prefix):]; children[remainder.split('/')[0]].append(p)
    order = list(dict.fromkeys(p[len(prefix):].split('/')[0] for p in link_order[current] if p.startswith(prefix) and p != current))
    order += sorted(set(children)-set(order))
    nodes = []
    for key in order:
        if key not in children: continue
        if key.endswith('.md'):
            p = prefix+key; page = pages[routes[p]]; nodes.append({'title':page['title'],'route':page['route'],'children':[]})
        else:
            path = prefix+key+'/'; index = path+'README.md'; sub = build_tree(path,route_prefix)
            nodes.append({'title':pages[routes[index]]['title'] if index in files else key.replace('-',' ').title(),'route':routes.get(index),'children':sub})
    return nodes

nav = build_tree('docs/','/learn')
flat = ['/learn']
def visit(nodes):
    for n in nodes:
        if n.get('route'): flat.append(n['route'])
        visit(n['children'])
visit(nav)
assert len(flat)==len(set(flat))==len(pages), (len(flat),len(pages),set(pages)-set(flat))
for p in pages.values():
    for a in BeautifulSoup(p['html'],'html.parser').find_all('a',href=True):
        u=urlsplit(a['href'])
        if not u.scheme and u.path.startswith('/learn'):
            assert u.path in pages, (p['path'],u.path)
            if u.fragment and unquote(u.fragment) not in headings_by_route[u.path]: print('Anchor needs review:',p['path'],a['href'])

def write(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, separators=(',',':'))+'\n',encoding='utf-8')
write(ROOT/'generated/pages.json', {k:{a:b for a,b in v.items() if a!='text'} for k,v in pages.items()})
write(ROOT/'generated/navigation.json', {'tree':nav,'order':flat})
write(ROOT/'public/search-index.json', [{k:p[k] for k in ('title','route','path','text')} for p in pages.values()])
write(ROOT/'generated/report.json', {'pages':len(pages),'manualPages':sum(p.startswith('docs/') for p in files),'fallbackLinks':fallback})
print(f'Generated {len(pages)} pages; {len(fallback)} links point to source files in their owning repositories.')
