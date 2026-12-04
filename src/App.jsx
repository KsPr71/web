import { useEffect, useState } from 'react';
import {
  Commercial, Conflicts, DownloadCta, Faq, Features, Footer, Hero, HowItWorks, Nav, Plans,
} from './components/Sections.jsx';

const THEME_KEY = 'wincopier-theme';

function initialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* almacenamiento no disponible */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* sin persistencia */ }
  }, [theme]);

  return (
    <>
      <a className="skip-link" href="#funciones">Saltar al contenido</a>
      <Nav theme={theme} onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Conflicts />
        <Commercial />
        <Plans />
        <Faq />
        <DownloadCta />
      </main>
      <Footer />
    </>
  );
}
