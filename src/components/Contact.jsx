import { useEffect, useRef, useState } from 'react';
import { revealOnScroll } from '../gsap.js';

const field =
  'w-full rounded border border-primary-gold/20 bg-primary-gold/5 p-4 text-primary-white placeholder-gray-500 focus:border-primary-gold focus:outline-none';

export default function Contact() {
  const ref = useRef(null);
  const [sent, setSent] = useState(false);
  useEffect(() => revealOnScroll(ref.current), []);

  // Demo only: wire this to your form backend (Formspree, an API route, etc.).
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contact" ref={ref} className="border-t border-primary-gold/20 bg-primary-black px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-4xl font-bold text-primary-gold md:text-6xl">Get In Touch</h2>
        <form onSubmit={onSubmit} className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <label className="sr-only" htmlFor="name">Full name</label>
          <input id="name" name="name" type="text" required placeholder="Full name" className={field} />
          <label className="sr-only" htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" required placeholder="Email address" className={field} />
          <label className="sr-only" htmlFor="message">Project details</label>
          <textarea id="message" name="message" required placeholder="Tell us about your project" className={`${field} h-40 md:col-span-2`} />
          <button type="submit" className="rounded bg-primary-gold px-8 py-4 font-bold text-primary-black transition-colors hover:bg-primary-gold/80 md:col-span-2">
            Send message
          </button>
          {sent && (
            <p role="status" className="text-center text-primary-gold md:col-span-2">
              Thanks! This demo form doesn't send anything, but your message would be on its way.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
