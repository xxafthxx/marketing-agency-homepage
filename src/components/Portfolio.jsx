import { useEffect, useRef } from 'react';
import { revealOnScroll } from '../gsap.js';

// Fictional projects; the covers are pure CSS so the page has no external image dependencies.
const projects = [
  { name: 'Luxe Brand', category: 'Branding', cover: 'from-amber-500/40 via-yellow-900/30 to-black', mark: 'L' },
  { name: 'Nova Tech', category: 'Web Design', cover: 'from-sky-500/30 via-indigo-900/40 to-black', mark: 'N' },
  { name: 'Aether', category: 'App Design', cover: 'from-fuchsia-500/30 via-purple-900/40 to-black', mark: 'A' },
  { name: 'Echo', category: 'Content', cover: 'from-emerald-500/30 via-teal-900/40 to-black', mark: 'E' },
];

export default function Portfolio() {
  const ref = useRef(null);
  useEffect(() => revealOnScroll(ref.current, { stagger: 0.15 }), []);

  return (
    <section id="portfolio" ref={ref} className="border-t border-primary-gold/20 bg-primary-black px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 data-reveal className="mb-12 text-center text-4xl font-bold text-primary-gold md:text-6xl">Selected Work</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.name} data-reveal className="group relative overflow-hidden rounded-xl">
              <div
                role="img"
                aria-label={`${p.name}: ${p.category} project cover`}
                className={`relative h-[400px] w-full bg-gradient-to-br ${p.cover} transition-transform duration-500 group-hover:scale-105`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.12),transparent_45%)]" />
                <span className="absolute right-8 top-6 text-[10rem] font-extrabold leading-none text-white/10">{p.mark}</span>
              </div>
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-8">
                <p className="mb-1 text-sm text-primary-gold">{p.category}</p>
                <h3 className="text-2xl font-bold text-primary-white">{p.name}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
