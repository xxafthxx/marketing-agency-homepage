import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../gsap.js';

export default function Hero() {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power4.out', duration: 1.2 } })
        .from('[data-hero="title"]', { opacity: 0, y: 40 })
        .from('[data-hero="copy"]', { opacity: 0, y: 24 }, '-=0.8')
        .from('[data-hero="cta"]', { opacity: 0, y: 16 }, '-=0.8');
      gsap.to('[data-hero="glow"]', { scale: 1.25, opacity: 0.6, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={root} className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-primary-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-gold/10 via-transparent to-transparent" />
      <div data-hero="glow" className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-gold/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <h1 data-hero="title" className="mb-6 text-6xl font-extrabold leading-none tracking-tight text-primary-gold md:text-8xl">
          Elevate Your Brand.
        </h1>
        <p data-hero="copy" className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-primary-white md:text-2xl">
          We craft immersive digital experiences that redefine industry standards, combining strategic insight with
          cutting-edge design to move your vision forward.
        </p>
        <div data-hero="cta" className="flex flex-col justify-center gap-4 pt-10 sm:flex-row">
          <a href="#portfolio" className="rounded-full bg-primary-gold px-8 py-4 font-bold text-primary-black shadow-lg transition-colors duration-300 hover:bg-white">
            Explore our work
          </a>
          <a href="#contact" className="rounded-full border border-primary-gold/40 px-8 py-4 font-bold text-primary-gold transition-colors duration-300 hover:border-primary-gold">
            Book a free audit
          </a>
        </div>
      </div>

      <a href="#services" aria-label="Scroll to services" className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <span className="block h-12 w-0.5 rounded-full bg-primary-gold/50" />
      </a>
    </section>
  );
}
