import Link from 'next/link';
import { ArrowDownRight, ArrowRight, CalendarDays, Flower } from 'lucide-react';
import { ServiceLab, DetailRows, Lookbook, ManifestoCopy } from '@/components/Editorial';
import { BeautyHero } from '@/components/AtelierExperience';
import './atelier.css';
import './editorial.css';

export default function Home() {
  return <>
    <div className="atelier-site">
      <section className="at-hero" id="top">
       <div className="at-hero-grain" aria-hidden="true"/>
       <div className="at-hero-top"><span>INDEPENDENT BEAUTY ATELIER</span><span className="at-top-index">NIGERIA &nbsp; / &nbsp; EST. IN ARTISTRY</span></div>
       <BeautyHero/>
       <div className="at-hero-footer"><span>MAKEUP · HAIR · NAILS · LASHES · PEDICURE</span><a href="#discover" aria-label="Explore the atelier">SCROLL TO DISCOVER <ArrowDownRight size={19}/></a><span>01 — 06</span></div>
      </section>
    </div>
    <div className="beauty-edit">
      <section className="be-manifesto be-panel" id="discover">
        <h2>We don’t do<br/><em>ordinary</em> beauty.</h2>
        <ManifestoCopy />
        <Flower className="be-flower" aria-hidden="true"/>
      </section>
      <ServiceLab />
      <section className="be-products be-panel" aria-label="Art is you">
        <div><h2>ART<br/><i>IS</i><br/>YOU.</h2><span className="be-orbit" aria-hidden="true">✦</span><small>Beauty as self-expression</small></div>
      </section>
      <section className="be-details be-panel">
        <div><h2>It’s in the<br/><em>little things,</em></h2><small>Expert care for<br/>a polished, confident<br/>you — from head to toe.</small></div>
        <DetailRows />
      </section>
      <Lookbook />
      <section className="be-close be-panel">
        <h2>Let’s make<br/>something <em>beautiful.</em></h2>
        <p>Book your beauty experience today and<br/>let our artistry bring your vision to life.</p>
        <div className="be-actions"><Link className="be-pill" href="/book">Book an appointment <ArrowRight/></Link><Link className="be-secondary" href="/contact"><CalendarDays/> Ask about availability</Link></div>
      </section>
    </div>
  </>
}
