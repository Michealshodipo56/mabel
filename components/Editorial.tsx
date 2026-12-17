'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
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
const statements = [
  'A curated beauty experience that celebrates your unique features, style, and story.',
  'Soft glam or a statement look, with the details that make it yours.',
  'From the first brushstroke to the finishing touch, we make time for the little things.',
  'Come for the occasion or make an ordinary day feel a little more like you.',
];

export function ManifestoCopy() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const next = () => setIndex(current => (current + 1) % statements.length);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(motion.matches);
    sync();
    motion.addEventListener('change', sync);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (paused || reduced || !visible) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) next();
    }, 5200);
    const onVisibility = () => { if (!document.hidden) next(); };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [index, paused, reduced, visible]);

  const label = reduced ? 'Next beauty statement' : paused ? 'Resume changing beauty statements' : 'Pause changing beauty statements';
  return <div className="be-manifesto-copy" ref={container}>
    <div className="be-statements" aria-live={reduced ? 'polite' : 'off'}>
      {statements.map((statement, i) => <p key={statement} aria-hidden={i !== index} className={i === index ? 'current' : undefined}>{statement}</p>)}
    </div>
    <div className="be-statement-controls">
      <span aria-hidden="true">{String(index + 1).padStart(2, '0')} / 04</span>
      <button type="button" aria-label={label} onClick={reduced ? next : () => setPaused(value => !value)}>
        {reduced ? <ChevronRight/> : paused ? <Play/> : <Pause/>}
      </button>
    </div>
  </div>;
}

const pexels = (id:number, width:number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

const routines: Record<string, { id:number; caption:string }> = {
  makeup: { id:6953622, caption:'Applying the base' },
  hair: { id:28863315, caption:'Shaping the style' },
  nails: { id:6135695, caption:'Applying the polish' },
  pedicure: { id:34930123, caption:'Pedicure care' },
  lashes: { id:5128233, caption:'Applying lashes' },
};

export function DetailRows() {
  const [active, setActive] = useState<string | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const point = useRef({x:0, y:0});
  const positionCard = () => {
    frame.current = 0;
    const element = card.current;
    if (!element) return;
    const {x,y} = point.current;
    const width = 172;
    const height = 144;
    const gap = 14;
    const safe = 10;
    const left = Math.max(safe, Math.min(window.innerWidth - width - safe, x + width + gap > window.innerWidth ? x - width - gap : x + gap));
    const top = Math.max(safe, Math.min(window.innerHeight - height - safe, y + height + gap > window.innerHeight ? y - height - gap : y + gap));
    element.style.transform = `translate3d(${left}px, ${top}px, 0)`;
  };
  useEffect(() => {
    const hide = () => setActive(null);
    window.addEventListener('blur', hide);
    window.addEventListener('scroll', hide, { passive:true });
    return () => {
      window.removeEventListener('blur', hide);
      window.removeEventListener('scroll', hide);
      cancelAnimationFrame(frame.current);
    };
  }, []);
  function follow(event:PointerEvent, id:string) {
    if (event.pointerType !== 'mouse' || !matchMedia('(any-hover: hover)').matches) return;
    point.current = {x:event.clientX,y:event.clientY};
    if (active !== id) setActive(id);
    if (!frame.current) frame.current = requestAnimationFrame(positionCard);
  }
  const routine = active ? routines[active] : null;
  return <div className="be-rows">
    {services.map((service, i) => {
      const Icon = icons[i];
      return <Link key={service.id} href={'/services/'+service.id}
        onPointerEnter={event => follow(event, service.id)}
        onPointerMove={event => follow(event, service.id)}
        onPointerLeave={() => setActive(null)}>
        <span><Icon/></span>{service.name}<ChevronRight/>
      </Link>;
    })}
    {routine && createPortal(
      <div className="be-routine-preview" ref={element => { card.current = element; if (element) positionCard(); }} aria-hidden="true">
        <div key={routine.id} className="be-routine-card">
          <img src={pexels(routine.id, 440)} alt="" draggable={false}/>
          <span>{routine.caption}</span>
        </div>
      </div>, document.body)}
  </div>;
}

const looks = [
  [7827006,'The Everyday Glow','makeup'],
  [37472879,'The Luxe Updo','hair'],
  [34885844,'The Polished Detail','nails'],
] as const;

export function Lookbook(){
  const [start,setStart]=useState(0);
  return <section className="be-gallery be-panel"><small className="be-rule">Inspiration</small>
    <div className="be-gallery-head"><h2>Looks to<br/><em>luxe for:</em></h2><div className="be-actions">{[-1,1].map(dir=><button key={dir} className="be-round" aria-label={dir<0?'Previous look':'Next look'} onClick={()=>setStart(current=>(current+dir+looks.length)%looks.length)}>{dir<0?<ChevronLeft/>:<ChevronRight/>}</button>)}</div></div>
    <div className="be-prints" aria-live="polite">{looks.map((_,i)=>{const [img,title,id]=looks[(i+start)%looks.length];return <Link key={i} href={'/services/'+id}><img key={img} src={pexels(img, 900)} width={900} height={830} alt="" loading="lazy"/><span>{title}</span><ArrowRight/></Link>})}</div>
  </section>
}
