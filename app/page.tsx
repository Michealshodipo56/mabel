import Link from 'next/link';
import { ArrowRight, CalendarDays, Flower } from 'lucide-react';
import { Hero, ServiceLab, DetailRows, Lookbook } from '@/components/Editorial';
import './editorial.css';

export default function Home() {
  return <div className="beauty-edit">
    <Hero />
    <section className="be-manifesto be-panel">
      <h2>We don’t do<br/><em>ordinary</em> beauty.</h2>
      <p>A curated beauty experience that celebrates your unique features, style, and story.</p>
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
}
