import { useEffect, useState } from 'react';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#portfolio', label: 'Work' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-primary-black/90 backdrop-blur border-b border-primary-gold/10' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6" aria-label="Main">
        <a href="#top" className="text-2xl font-extrabold tracking-tight text-primary-gold">
          Elevate<span className="text-primary-white">.</span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-gray-300 transition-colors hover:text-primary-gold">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="rounded-full bg-primary-gold px-5 py-2 text-sm font-bold text-primary-black transition-colors hover:bg-white">
            Start a project
          </a>
        </div>
        <button
          className="text-primary-gold md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="space-y-1 px-6 pb-6 md:hidden">
          {[...links, { href: '#contact', label: 'Start a project' }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2 text-lg text-gray-200 hover:text-primary-gold">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
