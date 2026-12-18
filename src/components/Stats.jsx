import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../gsap.js';

const stats = [
  { value: 10, suffix: '+', label: 'Years of expertise' },
  { value: 200, suffix: '+', label: 'Campaigns launched' },
  { value: 98, suffix: '%', label: 'Client retention' },
];

export default function Stats() {
  const ref = useRef(null);

  useEffect(() => {
    const nums = ref.current.querySelectorAll('[data-count]');
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      nums.forEach((el) => {
        const counter = { v: 0 };
        gsap.to(counter, {
          v: Number(el.dataset.count),
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true },
          onUpdate: () => { el.textContent = Math.round(counter.v); },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="border-t border-primary-gold/20 bg-primary-black px-6 py-24">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="mb-14 text-4xl font-bold text-primary-gold md:text-5xl">Why partners choose Elevate</h2>
        <dl className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-2 text-gray-400">{s.label}</dt>
              <dd className="text-6xl font-extrabold text-primary-white">
                <span data-count={s.value}>{s.value}</span>
                <span className="text-primary-gold">{s.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
