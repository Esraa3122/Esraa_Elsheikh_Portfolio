import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

const links = ['Home', 'Projects', 'About', 'Experience', 'Contact'];
export default function Navbar() {
  const [active, setActive] = useState('Home');
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');

  useEffect(() => {
    const sections = links.map((label) => document.getElementById(label.toLowerCase()));
    const sync = () => {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const index =
        sections.filter((section) => section && section.getBoundingClientRect().top < 145).length - 1;
      setActive(bottom ? 'Contact' : links[Math.max(0, index)]);
    };
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('keydown', close);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('keydown', close);
    };
  }, []);

  function switchMode() {
    const mode = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = mode;
    setDark(!dark);
    try {
      localStorage.setItem('em-theme', mode);
    } catch {
      /* Private browsing can block storage. */
    }
  }

  return (
    <header
      className="header"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <img src="./em.svg" alt="" width="54" height="38" />
          Esraa Mosad
        </a>
        <nav id="menu" aria-label="Main" className={open ? 'open' : ''}>
          {links.map((label) => (
            <a
              key={label}
              href={'#' + label.toLowerCase()}
              aria-current={active === label ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-tools">
          <button
            className="round"
            aria-label={dark ? 'Use light mode' : 'Use dark mode'}
            onClick={switchMode}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a href="#contact" className="pill charcoal" onClick={() => setOpen(false)}>
            Let's talk
          </a>
          <button
            className="round hamburger"
            aria-expanded={open}
            aria-controls="menu"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
