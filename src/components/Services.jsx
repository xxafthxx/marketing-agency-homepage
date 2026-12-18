import { useEffect, useRef } from 'react';
import { revealOnScroll } from '../gsap.js';

const services = [
  { title: 'Brand Strategy', desc: 'Defining your unique identity in a crowded market.' },
  { title: 'Digital Experience', desc: 'Crafting immersive websites and mobile applications.' },
  { title: 'Content Creation', desc: 'Storytelling that resonates and drives engagement.' },
  { title: 'Social Media', desc: 'Amplifying your presence across every digital channel.' },
];

export default function Services() {
  const ref = useRef(null);
  useEffect(() => revealOnScroll(ref.current, { stagger: 0.12 }), []);

  return (
    <section id="services" ref={ref} className="border-t border-primary-gold/20 bg-primary-black px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 data-reveal className="mb-12 text-center text-4xl font-bold text-primary-gold md:text-6xl">Our Services</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article
              key={s.title}
              data-reveal
              className="group rounded-lg border border-primary-gold/10 bg-primary-gold/5 p-8 transition-all duration-300 hover:border-primary-gold hover:bg-primary-gold/20"
            >
              <h3 className="mb-4 text-xl font-bold text-primary-gold transition-transform group-hover:scale-105">{s.title}</h3>
              <p className="text-gray-400">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
