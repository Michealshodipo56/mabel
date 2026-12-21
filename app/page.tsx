import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Asterisk } from 'lucide-react';
import { BeautyIndex, EditorialMotion } from '@/components/BeautyInFocus';
import './beauty-in-focus.css';

const notes = [
  { image: 'occasion', title: 'For the occasion', category: 'makeup', alt: 'A makeup artist applying bright eyeshadow', position: '57% center' },
  { image: 'updo', title: 'The art of the updo', category: 'hair', alt: 'An elegant updo pinned with white flowers', position: '50% 44%' },
  { image: 'finish', title: 'The finishing touch', category: 'nails', alt: 'Pink nail art and a gold ring against a dark backdrop', position: '50% 55%' },
];

export default function Home() {
  return (
    <div className="oj-edit">
      <EditorialMotion />
      <section className="oj-hero" aria-labelledby="oj-headline">
        <div className="oj-hero-meta oj-wrap"><span>Independent beauty atelier</span><span>Makeup · Hair · Nails · Lashes · Pedicure</span></div>
        <div className="oj-hero-grid oj-wrap">
          <div className="oj-hero-copy">
            <div className="oj-label"><Asterisk size={16} aria-hidden="true"/> The Beauty Edit / No. 01</div>
            <h1 id="oj-headline">Beauty<br/>{' '}in <em>focus.</em></h1>
            <p>Makeup, hair and the details that make a look feel like yours.</p>
            <Link className="oj-button" href="/book">Book an appointment <ArrowUpRight size={19}/></Link>
          </div>
          <figure className="oj-cover">
            <div className="oj-cover-heading"><span><Asterisk size={14} aria-hidden="true"/> The Beauty Desk</span><span>Contact sheet / 001</span></div>
            <div className="oj-contact-sheet">
              <Link className="oj-sheet-cell oj-sheet-main" href="/services/makeup">
                <img src="/beauty-in-focus/hero.webp" alt="Makeup brushes caught in a cloud of powder" width="733" height="1100" fetchPriority="high"/>
                <span className="oj-sheet-label"><b>01</b> Makeup <ArrowUpRight size={15}/></span>
              </Link>
              <Link className="oj-sheet-cell" href="/services/nails">
                <img src="/beauty-in-focus/nails.webp" alt="Red polish being applied during a manicure" width="650" height="950"/>
                <span className="oj-sheet-label"><b>02</b> Nails <ArrowUpRight size={15}/></span>
              </Link>
              <Link className="oj-sheet-cell" href="/services/lashes">
                <img src="/beauty-in-focus/lashes.webp" alt="Close-up detail of a lash treatment" width="650" height="950"/>
                <span className="oj-sheet-label"><b>03</b> Lashes <ArrowUpRight size={15}/></span>
              </Link>
            </div>
            <figcaption><span>Fig. 01 <b> / </b> Studies in texture</span><span>Tap a frame to explore</span></figcaption>
          </figure>
        </div>
        <div className="oj-hero-end oj-wrap"><a href="#beauty-index">Explore the studio <ArrowDown size={14}/></a><span>01 — THE COVER</span></div>
      </section>

      <BeautyIndex />

      <section className="oj-ritual" aria-labelledby="oj-ritual-title">
        <div className="oj-ritual-grid oj-wrap">
          <figure data-oj-reveal>
            <img src="/beauty-in-focus/ritual.webp" alt="Close-up of hands carefully parting a woman's hair" width="680" height="860" loading="lazy"/>
            <figcaption>Fig. 02 / The craft behind the chair</figcaption>
          </figure>
          <div className="oj-ritual-copy" data-oj-reveal>
            <div className="oj-label"><Asterisk size={16} aria-hidden="true"/> 03 / The OJUEWA approach</div>
            <h2 id="oj-ritual-title">The art is in<br/> <em>the details.</em></h2>
            <p>A clean part. A polished edge. A shade that looks like you. The little things are what make a look feel right.</p>
            <Link href="/about" className="oj-text-link">Get to know OJUEWA <ArrowUpRight size={16}/></Link>
          </div>
          <span className="oj-ritual-number" aria-hidden="true">03</span>
        </div>
      </section>

      <section className="oj-notes oj-wrap" aria-labelledby="oj-notes-title">
        <div className="oj-notes-head" data-oj-reveal>
          <div><div className="oj-label">04 / The lookbook</div><h2 id="oj-notes-title">Notes on <em>beauty.</em></h2></div>
          <Link href="/gallery" className="oj-text-link">Explore the gallery <ArrowUpRight size={16}/></Link>
        </div>
        <div className="oj-note-grid">
          {notes.map((note, i) => <Link className="oj-note" href={'/services/'+note.category} key={note.image} data-oj-reveal>
            <div className="oj-note-img"><img src={'/beauty-in-focus/'+note.image+'.webp'} alt={note.alt} width="480" height="550" loading="lazy" style={{objectPosition:note.position}}/></div>
            <div className="oj-note-info"><span>0{i+1}</span><h3>{note.title}</h3><ArrowUpRight size={20}/></div>
          </Link>)}
        </div>
        <p className="oj-photo-credit">Editorial inspiration photography. Images do not depict OJUEWA client work.</p>
      </section>

      <section className="oj-last" aria-labelledby="oj-last-title"><div className="oj-wrap oj-last-inner" data-oj-reveal>
        <div className="oj-label"><Asterisk size={16} aria-hidden="true"/> 05 / Your appointment</div>
        <h2 id="oj-last-title">A little time<br/> <em>for yourself.</em></h2>
        <p>Tell us what you have in mind and request a time with the studio.</p>
        <Link className="oj-button" href="/book">Find your appointment <ArrowUpRight size={19}/></Link>
        <Link className="oj-text-link" href="/contact">Ask a question <ArrowUpRight size={15}/></Link>
      </div></section>
    </div>
  );
}
