'use client';

import Link from 'next/link';
import {
  createContext, useCallback, useContext, useEffect, useRef, useState,
  type CSSProperties, type ReactNode,
} from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { services } from '@/lib/data';

const feature = [
  { id:'makeup', name:'Makeup', alt:'A makeup artist working precisely around the eye', position:'52% 44%' },
  { id:'hair', name:'Hair', alt:'Braids being styled in a salon', position:'50% 44%' },
  { id:'nails', name:'Nails', alt:'Close-up of a red manicure in progress', position:'55% 38%' },
  { id:'lashes', name:'Lashes', alt:'Close-up of a lash application', position:'50% 52%' },
  { id:'pedicure', name:'Pedicure', alt:'A foot treatment in progress at a salon', position:'49% 50%' },
] as const;

const MotionContext = createContext({ running: false, paused: false, reduced: false, toggle: () => {} });

/** One pause control governs all ambient motion, including the automatic deck. */
export function EditorialStage({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(preference.matches);
    const visibility = () => setHidden(document.hidden);
    update(); visibility();
    preference.addEventListener('change', update);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      preference.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);
  const toggle = useCallback(() => setPaused(value => !value), []);
  const running = !paused && !reduced && !hidden;
  return <MotionContext.Provider value={{running, paused, reduced, toggle}}>
    <div className="oj-edit" data-motion-paused={!running}>{children}</div>
  </MotionContext.Provider>;
}

export function MotionToggle() {
  const { paused, reduced, toggle } = useContext(MotionContext);
  return <button className="oj-motion-toggle" type="button" onClick={toggle} disabled={reduced}
    aria-label={reduced ? 'Motion disabled by accessibility preference' : paused ? 'Resume page motion' : 'Pause page motion'} aria-pressed={paused || reduced}>
    {paused || reduced ? <Play size={12} aria-hidden="true"/> : <Pause size={12} aria-hidden="true"/>}
    <span>{reduced ? 'Motion off' : paused ? 'Resume motion' : 'Pause motion'}</span>
  </button>;
}

function useVisible<T extends HTMLElement>(threshold = .12) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    if (!('IntersectionObserver' in window)) { setVisible(true); return; }
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {threshold});
    io.observe(ref.current);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/** Physical, continuously advancing five-frame carousel. */
export function BeautyIndex() {
  const [active, setActive] = useState(0);
  const [hovered, hover] = useState(false);
  const [focused, focus] = useState(false);
  const [localPause, setLocalPause] = useState(false);
  const { running, reduced } = useContext(MotionContext);
  const { ref, visible } = useVisible<HTMLElement>(.25);
  const strip = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const clickedSwipe = useRef(false);
  const item = feature[active];
  const service = services.find(s => s.id === item.id)!;
  const change = (amount: number) => setActive(i => (i + amount + feature.length) % feature.length);
  const auto = running && visible && !hovered && !focused && !localPause;
  useEffect(() => {
    if (!auto) return;
    const timer = window.setTimeout(() => setActive(i => (i + 1) % feature.length), 5200);
    return () => window.clearTimeout(timer);
  }, [auto, active]);

  return <section ref={ref} id="beauty-index" className="oj-repertoire" aria-labelledby="oj-index-title" data-oj-ambient>
    <div className="oj-wrap">
      <div className="oj-repertoire-head" data-oj-reveal>
        <div><span className="oj-label">02 / The beauty repertoire</span><h2 id="oj-index-title">Five ways to <em>be you.</em></h2></div>
        <p>Every detail has a language of its own. Flick through the treatments and find yours.</p>
      </div>
      <div className="oj-film-shell">
        <div className="oj-film-mast"><span>OJUEWA / BEAUTY STUDIES</span><span><span className="oj-film-live" aria-hidden="true"/> {auto ? 'FILM IN MOTION' : 'FRAME BY FRAME'}</span><span>0{active + 1} / 0{feature.length}</span></div>
        <div className="oj-film-perforations" aria-hidden="true"/>
        <div className="oj-film-stage"
          onPointerEnter={event => { if (event.pointerType === 'mouse') hover(true); }}
          onPointerLeave={() => { hover(false); pointer.current = null; }}
          onFocusCapture={() => focus(true)}
          onBlurCapture={event => {if (!event.currentTarget.contains(event.relatedTarget)) focus(false);}}
          onPointerDown={event => { if (event.pointerType !== 'mouse') { pointer.current = {x:event.clientX,y:event.clientY}; clickedSwipe.current = false; } }}
          onPointerCancel={() => { pointer.current = null; }}
          onPointerUp={event => {
            if (!pointer.current) return;
            const dx = event.clientX - pointer.current.x, dy = event.clientY - pointer.current.y;
            pointer.current = null;
            if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) { clickedSwipe.current = true; change(dx < 0 ? 1 : -1); }
          }}>
          {feature.map((frame, index) => {
            const slot = (index - active + 7) % feature.length - 2;
            return <button key={frame.id} className={'oj-film-frame'+(slot === 0 ? ' is-current' : '')}
              style={{'--slot':slot, '--distance':Math.abs(slot), zIndex:10-Math.abs(slot)} as CSSProperties}
              tabIndex={Math.abs(slot) <= 1 ? 0 : -1}
              aria-hidden={Math.abs(slot) > 1 ? true : undefined}
              aria-label={'Show '+frame.name} aria-pressed={slot === 0}
              onClick={() => { if (clickedSwipe.current) { clickedSwipe.current = false; return; } setActive(index); }}>
              <img src={'/beauty-in-focus/'+frame.id+'.webp'} alt={frame.alt} width="1050" height="640" loading="eager" decoding="async" style={{objectPosition:frame.position}}/>
              <span className="oj-film-caption"><b>0{index + 1}</b><span>{frame.name}</span><ArrowUpRight size={14} aria-hidden="true"/></span>
            </button>;
          })}
        </div>
        <div className="oj-film-perforations" aria-hidden="true"/>
        <div className="oj-film-controls">
          <div className="oj-film-pages" ref={strip} role="group" aria-label="Choose a beauty service" onKeyDown={event => {
            const current = Number((event.target as HTMLElement).dataset.index);
            if (!Number.isInteger(current)) return;
            let next: number;
            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (current + 1) % feature.length;
            else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (current + feature.length - 1) % feature.length;
            else if (event.key === 'Home') next = 0;
            else if (event.key === 'End') next = feature.length - 1;
            else return;
            event.preventDefault();setActive(next);
            strip.current?.querySelector<HTMLButtonElement>('[data-index="'+next+'"]')?.focus();
          }}
          onFocusCapture={() => focus(true)} onBlurCapture={event => {if (!event.currentTarget.contains(event.relatedTarget)) focus(false);}}>
            {feature.map((frame, index) => <button type="button" key={frame.id} data-index={index} aria-pressed={active === index}
              aria-controls="oj-service-preview" onClick={() => setActive(index)}><small>0{index + 1}</small>{frame.name}</button>)}
          </div>
          <div className="oj-film-arrows">
            <button type="button" aria-label="Previous treatment" onClick={() => change(-1)}><ArrowLeft size={19}/></button>
            <button type="button" aria-label={localPause ? 'Play treatment carousel' : 'Pause treatment carousel'} disabled={reduced}
              aria-pressed={localPause || reduced} onClick={() => setLocalPause(value => !value)}>{localPause || reduced ? <Play size={15}/> : <Pause size={15}/>}</button>
            <button type="button" aria-label="Next treatment" onClick={() => change(1)}><ArrowRight size={19}/></button>
          </div>
        </div>
        <div className="oj-film-progress" aria-hidden="true"><span key={active + '-' + String(auto)} className={auto ? 'is-playing' : ''}/></div>
      </div>
      <div className="oj-repertoire-info" id="oj-service-preview">
        <div key={item.id} className="oj-repertoire-details"><span className="oj-label">{service.label}</span><h3>{service.name}</h3><p>{service.description}</p></div>
        <Link className="oj-button" href={'/gallery?category='+item.id}>Explore {item.name.toLowerCase()} <ArrowUpRight size={17}/></Link>
      </div>
      <p className="oj-film-credit">Artist and treatment photography for editorial inspiration; not verified OJUEWA client work.</p>
    </div>
  </section>;
}

export function EditorialMotion() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const elements = [...document.querySelectorAll<HTMLElement>('.oj-edit [data-oj-reveal], .oj-focus-footer [data-oj-reveal]')];
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('oj-seen');io.unobserve(entry.target);
      }
    }, {rootMargin:'0px 0px 10% 0px',threshold:0.01});
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) elements.forEach(el => {el.classList.add('oj-observe');io.observe(el);});
    const animated = [...document.querySelectorAll<HTMLElement>('.oj-edit [data-oj-ambient]')];
    const ambient = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle('oj-in-view', entry.isIntersecting);
    }, {threshold:0.01});
    animated.forEach(el => ambient.observe(el));
    return () => {
      io.disconnect();ambient.disconnect();
      elements.forEach(el=>el.classList.remove('oj-observe','oj-seen'));
      animated.forEach(el=>el.classList.remove('oj-in-view'));
    };
  }, []);
  return null;
}

/** A real horizontal photo strip, with a second copy for a seamless loop. */
export function LookbookStrip() {
  const photos = [
    { image:'/beauty-in-focus/occasion.webp', title:'For the occasion', category:'makeup', alt:'Bright eyeshadow being applied to a client', position:'57% center' },
    { image:'/beauty-in-focus/updo.webp', title:'The art of the updo', category:'hair', alt:'Elegant updo pinned with white flowers', position:'50% 44%' },
    { image:'/beauty-in-focus/finish.webp', title:'The finishing touch', category:'nails', alt:'Pink nail art with a gold ring', position:'50% 55%' },
    { image:'/work/10.webp', title:'A closer detail', category:'lashes', alt:'A lash extension session', position:'center' },
    { image:'/work/09.webp', title:'A moment of care', category:'pedicure', alt:'Foot care in progress', position:'center' },
  ];
  const track = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLDivElement>(null);
  const { running } = useContext(MotionContext);
  const { ref, visible } = useVisible<HTMLDivElement>(.15);
  const [hovered, hover] = useState(false);
  const [focused, focus] = useState(false);
  const [interacting, interact] = useState(false);
  useEffect(() => {
    const element = track.current, copies = group.current;
    if (!running || !visible || hovered || focused || interacting || !element || !copies) return;
    let id = 0, last = 0;
    let position = element.scrollLeft;
    const step = (now: number) => {
      if (last) {
        position += Math.min(now-last,50)*.036;
        if (position >= copies.offsetWidth) position -= copies.offsetWidth;
        element.scrollLeft = position;
      }
      last = now;id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [running, visible, hovered, focused, interacting]);
  const nudge = (direction: number) => {
    const element = track.current;
    if (!element) return;
    interact(true);
    element.scrollBy({left:direction * Math.min(element.clientWidth*.72,360), behavior:running ? 'smooth':'instant'});
  };
  return <section className="oj-living-lookbook" aria-labelledby="oj-notes-title">
    <div className="oj-wrap oj-lookbook-head" data-oj-reveal>
      <div><span className="oj-label">04 / The moving lookbook</span><h2 id="oj-notes-title">Notes on <em>beauty.</em></h2></div>
      <div className="oj-lookbook-actions"><Link href="/gallery" className="oj-text-link">Explore the gallery <ArrowUpRight size={16}/></Link><div className="oj-lookbook-arrows"><button type="button" aria-label="Previous lookbook prints" onClick={() => nudge(-1)}><ArrowLeft size={17}/></button><button type="button" aria-label={interacting ? 'Resume lookbook motion':'Pause lookbook motion'} aria-pressed={interacting} onClick={()=>interact(value=>!value)}>{interacting?<Play size={14}/>:<Pause size={14}/>}</button><button type="button" aria-label="Next lookbook prints" onClick={() => nudge(1)}><ArrowRight size={17}/></button></div></div>
    </div>
    <div ref={ref} className="oj-lookbook-viewport">
      <div ref={track} className="oj-lookbook-track" aria-label="Moving beauty lookbook"
        onPointerEnter={event=>{if(event.pointerType==='mouse')hover(true);}} onPointerLeave={()=>hover(false)}
        onFocusCapture={()=>focus(true)} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget))focus(false);}}
        onPointerDown={event=>{if(event.pointerType!=='mouse')interact(true);}}
        onWheel={event=>{if(Math.abs(event.deltaX)>8)interact(true);}}>
        {[0,1].map(copy=><div className="oj-lookbook-group" ref={copy===0?group:undefined} key={copy} aria-hidden={copy===1?true:undefined}>
          {photos.map((photo,index)=><Link href={'/gallery?category='+photo.category} key={photo.image} tabIndex={copy===1?-1:0} className="oj-print" style={{'--print-angle':index%2===0?'-1.4deg':'1.1deg'} as CSSProperties}>
            <div className="oj-print-top"><span>OJUEWA</span><span>0{index+1} / 05</span></div>
            <div className="oj-print-photo"><img src={photo.image} alt={copy===1?'':photo.alt} width="420" height="500" loading="lazy" decoding="async" style={{objectPosition:photo.position}}/></div>
            <div className="oj-print-caption"><span>{photo.title}</span><ArrowUpRight size={18} aria-hidden="true"/></div>
          </Link>)}
        </div>)}
      </div>
    </div>
    <p className="oj-wrap oj-photo-credit">Editorial inspiration photography. Images do not depict OJUEWA client work.</p>
  </section>;
}

export function StudioContactCard() {
  const [selected, setSelected] = useState<(typeof feature)[number] | null>(null);
  const selectedService = services.find(item => item.id === selected?.id);
  return <section className="oj-atelier-inquiry" aria-labelledby="oj-visit-title" data-oj-ambient>
    <div className="oj-wrap oj-atelier-inquiry-grid">
      <div className="oj-inquiry-copy" data-oj-reveal>
        <span className="oj-label">05 / Correspondence</span>
        <h2 id="oj-visit-title">See you<br/><em>in the studio.</em></h2>
        <p>Bring your references, an occasion, or simply a feeling. We’ll start the conversation there.</p>
        <Link href="/contact" className="oj-text-link">Ask us a question <ArrowUpRight size={16}/></Link>
        <div className="oj-inquiry-seal" aria-hidden="true">
          <svg className="oj-seal-ring oj-ambient" viewBox="0 0 120 120"><defs><path id="oj-seal-circle" d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"/></defs><circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" strokeWidth=".7"/><text fill="currentColor" fontSize="9.3" letterSpacing="2.5"><textPath href="#oj-seal-circle">THE BEAUTY ATELIER • OJUEWA • </textPath></text></svg>
          <img className="oj-seal-mark" src="/ojuewa-oj-mark.svg" width={37} height={37} alt=""/>
        </div>
      </div>
      <div className="oj-inquiry-ticket" data-oj-reveal>
        <div className="oj-ticket-mast"><span>OJUEWA / CORRESPONDENCE</span><span>REF. 005</span></div>
        <div className="oj-ticket-content">
          <div><h3>What interests you?</h3><p>Select a discipline or start with a general inquiry.</p>
            <div className="oj-ticket-choices" role="group" aria-label="Choose a beauty interest">
              {feature.map((item,index)=><button type="button" key={item.id} aria-pressed={selected?.id===item.id}
                onClick={()=>setSelected(selected?.id===item.id?null:item)}><small>0{index+1}</small>{item.name}<ArrowUpRight size={15}/></button>)}
            </div>
          </div>
          <div className="oj-ticket-print"><img key={selected?.id??'default'} src={selected?'/beauty-in-focus/'+selected.id+'.webp':'/beauty-in-focus/hero.webp'} alt={selected?.alt??'Makeup brushes and powder'} width="340" height="450" loading="lazy"/><span>{selectedService?.name??'Your beauty brief'}</span></div>
        </div>
        <div className="oj-ticket-stub"><span>MESSAGE THE STUDIO<br/>General inquiry only.</span><Link className="oj-button" href={selected?'/contact?service='+selected.id:'/contact'}>{selected?'Ask about '+selected.name.toLowerCase():'Contact the studio'} <ArrowUpRight size={19}/></Link></div>
      </div>
    </div>
  </section>;
}
