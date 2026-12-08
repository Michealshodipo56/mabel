'use client';
import Link from 'next/link';
import {ArrowUpRight,ChevronLeft,ChevronRight,MoveDownRight} from 'lucide-react';
import {useEffect,useRef,useState} from 'react';
import {services} from '@/lib/data';
import {BeautyAccent} from '@/components/BeautyAccent';

const heroLooks=[
{label:"01 / MAKEUP",word:"MAKEUP",image:'https://images.pexels.com/photos/20444522/pexels-photo-20444522.jpeg?auto=compress&cs=tinysrgb&w=1900',description:"Expert makeup artistry, beautifully applied."},
{label:"02 / HAIR",word:"HAIR",image:'https://images.pexels.com/photos/36441633/pexels-photo-36441633.jpeg?auto=compress&cs=tinysrgb&w=1900',description:"Braids, styling and hair artistry."},
{label:"03 / NAILS",word:"NAILS",image:'https://images.pexels.com/photos/34930140/pexels-photo-34930140.jpeg?auto=compress&cs=tinysrgb&w=1900',description:"Manicures with meticulous detail."},
{label:"04 / LASHES",word:"LASHES",image:'https://images.pexels.com/photos/5128233/pexels-photo-5128233.jpeg?auto=compress&cs=tinysrgb&w=1900',description:"Lash styling to frame your beauty."},
{label:"05 / PEDICURE",word:"PEDICURE",image:'https://images.pexels.com/photos/34930123/pexels-photo-34930123.jpeg?auto=compress&cs=tinysrgb&w=1900',description:"Thoughtful pedicure and foot care."}
];
export function MotionIn({children,className=''}:{children:React.ReactNode,className?:string}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const node=ref.current;if(!node)return;const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){node.classList.add('at-visible');observer.unobserve(node)}}},{threshold:.12});observer.observe(node);return()=>observer.disconnect()},[]);
 return <div ref={ref} className={'at-reveal '+className}>{children}</div>
}
export function ScrollMeter(){const [progress,setProgress]=useState(0);useEffect(()=>{let frame=0;const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const h=document.documentElement.scrollHeight-window.innerHeight;setProgress(h>0?window.scrollY/h*100:0)})};window.addEventListener('scroll',update,{passive:true});update();return()=>{window.removeEventListener('scroll',update);cancelAnimationFrame(frame)}},[]);return <div className="at-scroll-meter" aria-hidden="true" style={{width:progress+'%'}}/>}
export function BeautyCursor(){
 const [point,setPoint]=useState<{x:number,y:number}|null>(null);
 useEffect(()=>{if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;let raf=0;const move=(e:PointerEvent)=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>setPoint({x:e.clientX,y:e.clientY}))};window.addEventListener('pointermove',move,{passive:true});return()=>{window.removeEventListener('pointermove',move);cancelAnimationFrame(raf)}},[]);
 return point?<div aria-hidden="true" className="at-cursor-aura" style={{left:point.x,top:point.y}}/>:null;
}
export function BeautyHero(){
 const [active,setActive]=useState(0),[paused,setPaused]=useState(false);
 useEffect(()=>{if(paused)return;const timer=window.setInterval(()=>setActive(v=>(v+1)%heroLooks.length),6500);return()=>window.clearInterval(timer)},[paused]);
 return <div className="at-hero-campaign" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>
   <div className="at-hero-photo-stack">{heroLooks.map((look,i)=><div key={look.label} aria-hidden="true" className={'at-hero-slide '+(i===active?'is-active':'')} style={{backgroundImage:'url('+look.image+')'}}/>)}</div>
   <div className="at-hero-orbit" aria-hidden="true"><span>OJUEWA • BEAUTY ATELIER • OJUEWA •</span></div>
   <div className="at-hero-side-label" aria-hidden="true">ARTISTRY / IN MOTION</div>
   <div className="at-hero-headline"><span className="at-hero-kicker">MAKEUP · HAIR · NAILS · LASHES · PEDICURE</span><h1><span>THE ART</span><em>of</em><span className={'at-hero-word'+(heroLooks[active].word.length>6?' is-long':'')} key={heroLooks[active].word}>{heroLooks[active].word}</span></h1><div className="at-hero-bottom-line"><span>{heroLooks[active].description}</span><Link href="/book" className="at-hero-cta">ENTER THE ATELIER <ArrowUpRight size={20}/></Link></div></div>
   <div className="at-hero-switch"><span>{heroLooks[active].label}</span><div><button aria-label="Previous campaign image" onClick={()=>setActive(v=>(v+heroLooks.length-1)%heroLooks.length)}><ChevronLeft size={19}/></button><button aria-label="Next campaign image" onClick={()=>setActive(v=>(v+1)%heroLooks.length)}><ChevronRight size={19}/></button></div></div>
 </div>
}
export function LookSelector(){
 const [active,setActive]=useState(0),[direction,setDirection]=useState(1);
 const s=services[active];
 const select=(i:number)=>{setDirection(i>=active?1:-1);setActive(i)};
 return <div className="at-selector">
   <div className="at-selector-rail" role="tablist" aria-label="Beauty service collections">
    {services.map((item,i)=><button key={item.id} type="button" id={'beauty-tab-'+item.id} role="tab" aria-selected={i===active} aria-controls="beauty-panel" className={i===active?'is-selected':''} onClick={()=>select(i)}><span>0{i+1}.</span><strong>{item.name}</strong><ArrowUpRight size={20}/></button>)}
   </div>
   <div className="at-selector-stage" id="beauty-panel" role="tabpanel" aria-labelledby={'beauty-tab-'+s.id}>
    <div className="at-selector-image" key={s.id} style={{backgroundImage:'url('+s.image+')','--slide-direction':direction} as React.CSSProperties}/>
    <span className="at-stage-vertical">THE OJUEWA COLLECTION</span>
    <div className="at-stage-sticker" aria-hidden="true">Made<br/>for you <BeautyAccent kind="polish" className="at-sticker-emblem" /></div>
    <div className="at-stage-foot"><span>{s.label}</span><span>0{active+1} / 0{services.length}</span></div>
   </div>
   <div className="at-selector-story"><span className="at-small-label">THE EXPERIENCE / 0{active+1}</span><h3 key={s.intro}>{s.intro}</h3><p>{s.description}</p><Link href={'/book?service='+s.id} className="at-select-book">MAKE IT YOURS <MoveDownRight size={22}/></Link></div>
 </div>
}
