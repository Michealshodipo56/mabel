'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/lib/data';

const feature = [
  { id:'makeup', name:'Makeup', alt:'A makeup artist working precisely around the eye', position:'52% 44%' },
  { id:'hair', name:'Hair', alt:'Braids being styled in a salon', position:'50% 44%' },
  { id:'nails', name:'Nails', alt:'Close-up of a red manicure in progress', position:'55% 38%' },
  { id:'lashes', name:'Lashes', alt:'Close-up of a lash application', position:'50% 52%' },
  { id:'pedicure', name:'Pedicure', alt:'A foot treatment in progress at a salon', position:'49% 50%' },
] as const;

export function BeautyIndex() {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState([0]);
  const ref = useRef<HTMLDivElement>(null);
  const item = feature[active];
  const service = services.find(s => s.id === item.id)!;
  function choose(index: number) {
    setSeen(old => old.includes(index) ? old : [...old, index]);
    setActive(index);
  }
  return (
    <section id="beauty-index" className="oj-index" aria-labelledby="oj-index-title">
      <div className="oj-wrap">
        <div className="oj-index-head" data-oj-reveal>
          <div><div className="oj-label">02 / The treatment directory</div><h2 id="oj-index-title">The Beauty <em>Index.</em></h2></div>
          <p>Five ways to make it yours.<br/>Choose a treatment to take a closer look.</p>
        </div>
        <div className="oj-index-grid" data-oj-reveal>
          <div ref={ref} className="oj-index-list" role="group" aria-label="Choose a beauty service" onKeyDown={e => {
            const current = Number((e.target as HTMLElement).dataset.index);
            if (!Number.isInteger(current)) return;
            let next: number;
            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (current+1)%feature.length;
            else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (current-1+feature.length)%feature.length;
            else if (e.key === 'Home') next = 0;
            else if (e.key === 'End') next = feature.length-1;
            else return;
            e.preventDefault();
            choose(next);
            ref.current?.querySelector<HTMLButtonElement>('[data-index="'+next+'"]')?.focus();
          }}>
            {feature.map((f, i) => <button type="button" key={f.id} data-index={i} onClick={() => choose(i)} aria-pressed={i === active} aria-controls="oj-service-preview">
              <span className="oj-index-num">0{i+1}</span><span>{f.name}</span><ArrowUpRight size={19} aria-hidden="true"/>
            </button>)}
          </div>
          <div className="oj-index-display" id="oj-service-preview">
            <div className="oj-index-media">
              {seen.map(i => <img key={feature[i].id} className={i===active?'is-current':''} src={'/beauty-in-focus/'+feature[i].id+'.webp'} alt={i===active?feature[i].alt:''} aria-hidden={i!==active} width="1050" height="640" loading={i===0?'lazy':'eager'} style={{objectPosition:feature[i].position}}/>)}
              <i className="oj-frame-sign" aria-hidden="true">+</i><span className="oj-index-frame">FRAME 0{active+1} / 05</span>
            </div>
            <div className="oj-index-info">
              <div aria-live="polite"><h3>{service.name}</h3><p>{service.description}</p></div>
              <Link className="oj-button" href={'/gallery?category='+item.id}>Explore {item.name.toLowerCase()} <ArrowUpRight size={16}/></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EditorialMotion() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) { entry.target.classList.add('oj-seen'); io.unobserve(entry.target); }
      }
    }, { rootMargin: '0px 0px -20px 0px', threshold: 0.07 });
    document.querySelectorAll<HTMLElement>('[data-oj-reveal]').forEach(el => {
      el.classList.add('oj-observe'); io.observe(el);
    });
    return () => { io.disconnect(); document.querySelectorAll('.oj-observe').forEach(el=>el.classList.remove('oj-observe')); };
  }, []);
  return null;
}

export function StudioContactCard() {
  const [selected, setSelected] = useState<(typeof feature)[number] | null>(null);
  return (
    <section className="oj-visit" aria-labelledby="oj-visit-title">
      <div className="oj-wrap oj-visit-grid">
        <div className="oj-visit-intro" data-oj-reveal>
          <span className="oj-label">05 / Get in touch</span>
          <h2 id="oj-visit-title">See you<br/> <em>in the studio.</em></h2>
          <p>Have something in mind? Start with a service and tell us what you’re looking for.</p>
          <Link href="/contact" className="oj-text-link">Ask us a question <ArrowUpRight size={16}/></Link>
        </div>
        <div className="oj-visit-card" data-oj-reveal>
          <div className="oj-visit-card-head"><span>OJUEWA / INQUIRIES</span><span>01 — START HERE</span></div>
          <div className="oj-visit-card-body">
            <h3>What interests you?</h3>
            <div className="oj-visit-choices" role="group" aria-label="Choose a beauty interest">
              {feature.map(item => (
                <button type="button" key={item.id} aria-pressed={selected?.id === item.id}
                  onClick={() => setSelected(selected?.id === item.id ? null : item)}>{item.name}</button>
              ))}
            </div>
          </div>
          <div className="oj-visit-card-foot">
            <Link className="oj-button" href={selected ? '/contact?service=' + selected.id : '/contact'}>
              <span key={selected?.id ?? 'all'} className="oj-visit-cta-label">{selected ? 'Ask about ' + selected.name.toLowerCase() : 'Contact the studio'}</span><ArrowUpRight size={19}/>
            </Link>
            <p>Tell us about the look you have in mind.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
