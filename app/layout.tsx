import type { ReactNode } from 'react';
import { Header } from '../components/Header';
import { CopyHandler } from '../components/Controls';
import './globals.css';

export const metadata = { title: { default: 'Zengy Engine', template: '%s | Zengy' }, description: 'Zengy game engine documentation and guides.' };
const themeScript = `try{var t=localStorage.getItem('zengy-theme');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')}catch{document.documentElement.dataset.theme='dark'}`;
export default function RootLayout({children}: {children: ReactNode}) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:themeScript}}/></head><body><a className="skip" href="#main">Skip to content</a><Header/>{children}<CopyHandler/></body></html>;
}
