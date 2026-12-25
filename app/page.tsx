import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Asterisk } from 'lucide-react';
import { BeautyIndex, EditorialMotion, StudioContactCard } from '@/components/BeautyInFocus';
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
            <Link className="oj-button" href="/gallery">Explore our work <ArrowUpRight size={19}/></Link>
          </div>
          <figure className="oj-cover">
            <div className="oj-cover-heading"><span><Asterisk size={14} aria-hidden="true"/> The Beauty Desk</span><span>Contact sheet / 001</span></div>
            <div className="oj-contact-sheet">
              <Link className="oj-sheet-cell oj-sheet-main" href="/gallery?category=makeup">
                <img src="/beauty-in-focus/hero.webp" alt="Makeup brushes caught in a cloud of powder" width="733" height="1100" fetchPriority="high"/>
                <span className="oj-sheet-label"><b>01</b> Makeup <ArrowUpRight size={15}/></span>
              </Link>
              <Link className="oj-sheet-cell" href="/gallery?category=nails">
                <img src="/beauty-in-focus/nails.webp" alt="Red polish being applied during a manicure" width="650" height="950"/>
                <span className="oj-sheet-label"><b>02</b> Nails <ArrowUpRight size={15}/></span>
              </Link>
              <Link className="oj-sheet-cell" href="/gallery?category=lashes">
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

      <section className="oj-craft" aria-labelledby="oj-craft-title">
        <div className="oj-wrap">
          <div className="oj-craft-mast"><span>03 / In the studio</span><span>OJUEWA STUDIO NOTES</span></div>
          <div className="oj-craft-heading">
            <h2 id="oj-craft-title">Before the <em>mirror.</em></h2>
            <p>A closer look at the work behind a finished style.</p>
          </div>
          <div className="oj-craft-spread">
            <figure className="oj-craft-frame">
              <div className="oj-craft-photo">
                <img src="/beauty-in-focus/ritual.webp" alt="A stylist working on a client's hair" width="680" height="860" loading="lazy"/>
              </div>
              <figcaption><span>FRAME 01</span><span>Hair styling in progress</span></figcaption>
            </figure>
            <div className="oj-craft-note" data-oj-reveal>
              <Asterisk size={24} aria-hidden="true"/>
              <div><span className="oj-label">The consultation</span><h3>Bring a reference.<br/>Make it your own.</h3></div>
              <p>A photo, an outfit or just an occasion is enough to start. Tell us what you like and what you’d rather avoid.</p>
              <Link href="/about" className="oj-text-link">Meet OJUEWA <ArrowUpRight size={16}/></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="oj-notes oj-wrap" aria-labelledby="oj-notes-title">
        <div className="oj-notes-head" data-oj-reveal>
          <div><div className="oj-label">04 / The lookbook</div><h2 id="oj-notes-title">Notes on <em>beauty.</em></h2></div>
          <Link href="/gallery" className="oj-text-link">Explore the gallery <ArrowUpRight size={16}/></Link>
        </div>
        <div className="oj-note-grid">
          {notes.map((note, i) => <Link className="oj-note" href={'/gallery?category='+note.category} key={note.image} data-oj-reveal>
            <div className="oj-note-img"><img src={'/beauty-in-focus/'+note.image+'.webp'} alt={note.alt} width="480" height="550" loading="lazy" style={{objectPosition:note.position}}/></div>
            <div className="oj-note-info"><span>0{i+1}</span><h3>{note.title}</h3><ArrowUpRight size={20}/></div>
          </Link>)}
        </div>
        <p className="oj-photo-credit">Editorial inspiration photography. Images do not depict OJUEWA client work.</p>
      </section>

      <StudioContactCard />
    </div>
  );
}
