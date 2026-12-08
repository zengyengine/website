'use client';
import { useEffect, useRef, useState } from 'react';

type Entry = { title: string; route: string; path: string; text: string };
function isEntry(value: unknown): value is Entry {
  return (
    typeof value === 'object' &&
    value !== null &&
    'title' in value && typeof value.title === 'string' &&
    'route' in value && typeof value.route === 'string' &&
    'path' in value && typeof value.path === 'string' &&
    'text' in value && typeof value.text === 'string'
  );
}

export function Controls() {
  const [theme, setTheme] = useState('dark');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => { setTheme(document.documentElement.dataset.theme || 'dark'); }, []);
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('zengy-theme', next); } catch {}
    setTheme(next);
  }
  useEffect(() => {
    const handle = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setOpen(true); }
    };
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, []);
  useEffect(() => {
    if (open) { if (!dialog.current?.open) dialog.current?.showModal(); input.current?.focus(); }
    else if (dialog.current?.open) dialog.current.close();
  }, [open]);
  useEffect(() => {
    if (!open || loaded) return;
    const controller = new AbortController(); setError(false);
    fetch('/search-index.json', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw Error('Search unavailable');
        const data: unknown = await response.json();
        if (!Array.isArray(data) || !data.every(isEntry)) {
          throw Error('Search index has an invalid format');
        }
        setEntries(data);
        setLoaded(true);
      })
      .catch((error: unknown) => {
        if (!(error instanceof Error && error.name === 'AbortError')) {
          setError(true);
        }
      });
    return () => controller.abort();
  }, [open, loaded]);
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = terms.length ? entries.map(entry => {
    const title = entry.title.toLowerCase(), text = entry.text.toLowerCase(), path = entry.path.toLowerCase();
    return { entry, score: terms.every(term => title.includes(term) || text.includes(term) || path.includes(term)) ? terms.reduce((sum, term) => sum + (title.includes(term) ? 12 : 0) + (path.includes(term) ? 5 : 0) + (text.includes(term) ? 1 : 0), 0) : 0 };
  }).filter(result => result.score > 0).sort((a,b) => b.score-a.score).slice(0,15).map(result => result.entry) : [];
  return <div className="controls">
    <button ref={trigger} className="search-trigger" onClick={() => setOpen(true)}><span>Search docs</span><kbd>Ctrl K</kbd></button>
    <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title="Toggle theme">{theme === 'dark' ? '☀' : '☾'}</button>
    <dialog ref={dialog} className="search-dialog" onClose={() => {setOpen(false); trigger.current?.focus();}} onClick={e => {if(e.target===dialog.current) setOpen(false);}}>
      <div className="search-inner"><div className="search-top"><input ref={input} placeholder="Search all documentation…" aria-label="Search documentation" value={query} onChange={e => setQuery(e.target.value)}/><button onClick={() => setOpen(false)} aria-label="Close search">Esc</button></div>
      <div className="search-results" aria-live="polite">{error ? <p>Search could not load. Close and reopen to retry.</p> : !loaded ? <p>Loading index…</p> : !terms.length ? <p>Search by topic, command, type or function.</p> : !results.length ? <p>No matching pages.</p> : results.map(entry => <a key={entry.route} href={entry.route}><strong>{entry.title}</strong><small>{entry.path}</small></a>)}</div></div>
    </dialog>
  </div>;
}

export function CopyHandler() {
  useEffect(() => {
    const handle = async (event: MouseEvent) => {
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-copy]');
      if (!button) return;
      const code = button.closest('.code-block')?.querySelector('code');
      if (!code) return;
      try { await navigator.clipboard.writeText(code.textContent || ''); button.textContent = 'Copied!'; }
      catch { button.textContent = 'Copy failed'; }
      window.setTimeout(() => { button.textContent = 'Copy'; }, 1800);
    };
    document.addEventListener('click', handle);
    return () => document.removeEventListener('click', handle);
  }, []);
  return null;
}
