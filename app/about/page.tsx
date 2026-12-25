import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const metadata = { title: 'Our Story' };

const principles = [
  { title: 'Listen.', text: 'Begin with the person, their preferences and the look they have in mind.' },
  { title: 'Shape.', text: 'Choose details, textures and finishes that suit the occasion.' },
  { title: 'Refine.', text: 'Consider the small things that make the final look feel personal.' },
];

export default function About() {
  return (
    <div className="inner-page oj-inner oj-story-page">
      <div className="story-index"><span className="studio-eyebrow">OJUEWA / OUR STORY</span><span>THE PHILOSOPHY · 01</span></div>
      <section className="story-spread">
        <figure className="story-photo">
          <div><img src="/beauty-in-focus/ritual.webp" width={680} height={860} alt="Editorial reference of a hair stylist working carefully on a client's hair" fetchPriority="high" /></div>
          <figcaption><span>FIG. 01 / THE PROCESS</span><span>Editorial reference</span></figcaption>
        </figure>
        <div className="story-copy">
          <span className="studio-eyebrow">ARTISTRY WITH INTENTION</span>
          <h1>Beauty begins with <em>listening.</em></h1>
          <p className="story-lead">Artistry starts with shaping each detail around the person in the chair, not a prescribed idea of beauty.</p>
          <p>OJUEWA is a beauty-studio concept dedicated to thoughtful makeup, hairstyling, manicures and pedicures. The aim is a look that feels like you, beautifully.</p>
          <Link href="/gallery" className="story-link">Explore the beauty archive <ArrowUpRight size={18}/></Link>
        </div>
      </section>
      <section className="story-principles" aria-label="The OJUEWA philosophy">
        {principles.map((principle, index) => <article key={principle.title}><span className="studio-eyebrow">0{index + 1} / THE APPROACH</span><h2>{principle.title}</h2><p>{principle.text}</p></article>)}
      </section>
      <div className="story-end"><p>Authentic founder profiles and studio photographs will be shared once supplied by the business.</p><Link className="text-link" href="/contact">Get in touch <ArrowUpRight size={17}/></Link></div>
    </div>
  );
}
