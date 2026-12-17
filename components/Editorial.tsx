'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Paintbrush, Scissors, Eye, Flower2, Pipette, ChevronLeft, ChevronRight, Play, Pause, Sparkles } from 'lucide-react';
import { services } from '@/lib/data';

const icons = [Paintbrush,Scissors,Pipette,Flower2,Eye];
const slides = ['makeup','hair','nails','lashes','care'];
const photo = (name:string) => '/editorial/'+name+'.webp';

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touch = useRef<[number,number] | null>(null);
  useEffect(()=>{
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = ()=>setReduced(media.matches);
    sync(); media.addEventListener('change',sync);
    return ()=>media.removeEventListener('change',sync);
  },[]);
  useEffect(()=>{
    if(paused || reduced) return;
    const timer = setInterval(()=>{if(!document.hidden)setIndex(n=>(n+1)%slides.length)},7200);
    return ()=>clearInterval(timer);
  },[paused,reduced]);
  function select(n:number){setIndex((n+slides.length)%slides.length);setPaused(true)}
  return <section className="be-hero be-panel" aria-label="Beauty services slideshow"
    onFocusCapture={e=>{if(e.target.matches(':focus-visible'))setPaused(true)}}
    onTouchStart={e=>{touch.current=[e.touches[0].clientX,e.touches[0].clientY]}}
    onTouchEnd={e=>{if(!touch.current)return;const dx=e.changedTouches[0].clientX-touch.current[0],dy=e.changedTouches[0].clientY-touch.current[1];if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy))select(index+(dx<0?1:-1));touch.current=null}}>
    {slides.map((s,i)=><picture className={'be-slide '+(i===index?'current':'')} key={s} aria-hidden="true"><source media="(max-width:700px)" srcSet={photo('hero-'+s+'-sm')}/><img src={photo('hero-'+s)} alt="" fetchPriority={i===0?'high':'low'}/></picture>)}
    <div className="be-hero-copy"><small className="be-rule">Beauty services</small><h1 key={index}>THE ART<br/><em>OF</em><br/>{slides[index].toUpperCase()}</h1>
    <small>Beauty ・ Hair ・ Nails ・ Lashes</small><p>Professional beauty services<br/>for every version of you.</p>
    <div className="be-actions"><Link href="/book" className="be-pill">Book a service <ArrowRight/></Link>
    <button className="be-round" aria-label={reduced?'Next service':paused?'Play slideshow':'Pause slideshow'} onClick={()=>reduced?select(index+1):setPaused(!paused)}>{paused?<Play/>:reduced?<ChevronRight/>:<Pause/>}</button></div></div>
    <div className="be-seal" aria-hidden="true"><svg viewBox="0 0 120 74"><defs><g id="laurel"><path d="M28 70Q0 48 8 13" fill="none" stroke="currentColor"/>{Array.from({length:8},(_,i)=><g key={i} transform={`translate(${5+(i-2)*(i-2)*.65} ${17+i*6.3}) rotate(${-20+i*6})`}><path d="M0 0Q-5-2-5-8Q0-6 0 0M0 0Q4-6 7-7Q6-1 0 0" fill="currentColor"/></g>)}</g></defs><use href="#laurel"/><use href="#laurel" transform="translate(120 0) scale(-1 1)"/></svg>PREMIUM<br/>BEAUTY<br/>SERVICES<span>✧ ✧ ✧</span></div>
    <div className="be-dots">{slides.map((s,i)=><button key={s} onClick={()=>select(i)} aria-label={'Show '+s} aria-pressed={index===i}/>)}</div>
  </section>
}

export function ServiceLab(){
  const [active,setActive]=useState(0);
  const service=services[active];
  return <section className="be-lab be-panel" id="experiences"><small className="be-rule">Our services</small>
    <div className="be-lab-intro"><h2>Pick your<br/><em>kind of magic.</em></h2><small>Expert-led beauty services<br/>designed to enhance,<br/>refine, and express you.</small></div>
    <div className="be-lab-body"><div className="be-service-menu">{services.map((s,i)=>{const Icon=icons[i];return <button key={s.id} aria-pressed={i===active} onClick={()=>setActive(i)}><Icon/>{s.name}<ChevronRight/></button>})}</div>
    <figure className="be-service-photo"><img key={service.id} src={photo('svc-'+service.id)} alt={service.name+' editorial'} loading="lazy"/><span><Sparkles/>Studio<br/>edit</span></figure>
    <div key={service.name} className="be-service-story"><h3>{service.intro}</h3><p>{service.description}</p><Link href={'/services/'+service.id}>Explore {service.id}<ArrowRight/></Link></div></div>
  </section>
}
export function DetailRows(){return <div className="be-rows">{services.map((s,i)=>{const Icon=icons[i];return <Link key={s.id} href={'/services/'+s.id}><span><Icon/></span>{s.name}<ChevronRight/></Link>})}</div>}
const looks=[['glow','The Everyday Glow','makeup'],['updo','The Luxe Updo','hair'],['polish','The Polished Detail','nails']];
export function Lookbook(){
  const [start,setStart]=useState(0);
  return <section className="be-gallery be-panel"><small className="be-rule">Inspiration</small>
    <div className="be-gallery-head"><h2>Looks to<br/><em>luxe for:</em></h2><div className="be-actions">{[-1,1].map(dir=><button key={dir} className="be-round" aria-label={dir<0?'Previous look':'Next look'} onClick={()=>setStart((start+dir+looks.length)%looks.length)}>{dir<0?<ChevronLeft/>:<ChevronRight/>}</button>)}</div></div>
    <div className="be-prints">{looks.map((_,i)=>{const [img,title,id]=looks[(i+start)%looks.length];return <Link key={i} href={'/services/'+id}><img key={img} src={photo(img)} alt="" loading="lazy"/><span>{title}</span><ArrowRight/></Link>})}</div>
  </section>
}
