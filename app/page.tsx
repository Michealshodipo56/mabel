import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Asterisk } from 'lucide-react';
import { BeautyIndex, EditorialMotion, EditorialStage, LookbookStrip, MotionToggle, StudioContactCard } from '@/components/BeautyInFocus';
import './beauty-in-focus.css';

export default function Home() {
  return (
    <EditorialStage>
      <EditorialMotion />
      <section className="oj-hero" aria-labelledby="oj-headline" data-oj-ambient>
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
        <div className="oj-hero-end oj-wrap"><a href="#beauty-index">Explore the studio <ArrowDown size={14}/></a><MotionToggle/><span>01 — THE COVER</span></div>
      </section>

      <BeautyIndex />

      <section className="oj-making" aria-labelledby="oj-craft-title" data-oj-ambient>
        <div className="oj-wrap">
          <div className="oj-making-mast"><span className="oj-label">03 / In the studio</span><span>THE ART BEHIND THE LOOK</span></div>
          <div className="oj-making-spread">
            <div className="oj-making-scene" data-oj-reveal>
              <figure className="oj-making-primary">
                <div><img src="/beauty-in-focus/ritual.webp" alt="A stylist carefully working on a client's hair" width="680" height="860" loading="lazy"/></div>
                <figcaption>01 / THE HANDS BEHIND THE LOOK</figcaption>
              </figure>
              <figure className="oj-making-print oj-making-print-top oj-ambient">
                <img src="/work/10.webp" alt="Close detail of a lash extension session" width="340" height="280" loading="lazy"/>
                <figcaption>02 / PRECISION</figcaption>
              </figure>
              <figure className="oj-making-print oj-making-print-bottom oj-ambient">
                <img src="/work/09.webp" alt="Foot care performed with attention to detail" width="340" height="280" loading="lazy"/>
                <figcaption>03 / CARE</figcaption>
              </figure>
              <span className="oj-making-folio" aria-hidden="true">STUDIO NOTES / 003</span>
            </div>
            <div className="oj-making-copy" data-oj-reveal>
              <div className="oj-label"><Asterisk size={16}/> THE CONSULTATION</div>
              <h2 id="oj-craft-title">Before<br/>the <em>mirror.</em></h2>
              <p>A finished look begins with the little decisions, the texture, the lines, the details and the person sitting in the chair.</p>
              <div className="oj-making-index"><span><b>01</b> Listen.</span><span><b>02</b> Shape.</span><span><b>03</b> Refine.</span></div>
              <Link href="/about" className="oj-text-link">Meet OJUEWA <ArrowUpRight size={17}/></Link>
              <small>Editorial reference photography, not OJUEWA staff or client images.</small>
            </div>
          </div>
        </div>
      </section>

      <LookbookStrip />

      <StudioContactCard />
    </EditorialStage>
  );
}
