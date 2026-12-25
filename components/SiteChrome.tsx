'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState} from 'react';
import {ArrowUpRight,Menu,X} from 'lucide-react';

function Brand({footer=false}:{footer?:boolean}){
 return <Link href="/" className={'oj-wordmark '+(footer?'oj-wordmark-footer':'oj-wordmark-header')} aria-label="OJUEWA Beauty Atelier home">
  <img className="oj-wordmark-icon" src="/ojuewa-oj-mark.svg" width={50} height={50} alt="" aria-hidden="true"/>
  <span className="oj-wordmark-type"><img className="oj-wordmark-name" src="/ojuewa-oj-wordmark.svg" width={818} height={137} alt="" aria-hidden="true"/><small>BEAUTY ATELIER</small></span>
 </Link>;
}
export function Header(){
 const [open,setOpen]=useState(false);
 const path=usePathname();
 return <header className={path==='/'?"site-header oj-focus-header":"site-header site-header-interior"}><div className="header-inner">
 <div onClick={()=>setOpen(false)}><Brand/></div>
 <nav aria-label="Main navigation" className={open?'nav open':'nav'}>{[['/','Home'],['/gallery','Our Work'],['/about','Our Story'],['/contact','Contact']].map(([href,label])=><Link key={href} href={href} className={path===href?'active':''} aria-current={path===href?'page':undefined} onClick={()=>setOpen(false)}>{label}</Link>)}</nav>
 <button type="button" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} className="menu-toggle" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 </div></header>;
}
export function Footer(){
 const path=usePathname();
 if(path==='/') return <footer className="oj-focus-footer">
    <div className="oj-wrap">
      <div className="oj-footer-line">
        <Brand footer/>
        <nav aria-label="Explore OJUEWA"><Link href="/gallery">Our Work</Link><Link href="/about">Our story</Link><Link href="/contact">Contact</Link></nav>
        <a className="oj-footer-contact" href="https://wa.me/2349027506846">WhatsApp <ArrowUpRight size={16}/></a>
      </div>
      <div className="oj-footer-wall" aria-hidden="true" data-oj-reveal>{"OJUEWA".split("").map((letter,index)=><span key={index}>{letter}</span>)}</div>
      <div className="oj-footer-end"><span>© {new Date().getFullYear()} OJUEWA Beauty Atelier</span><Link href="/contact">Get in touch <ArrowUpRight size={14}/></Link></div>
    </div>
  </footer>;
 return <footer className="site-footer">
  <div className="footer-intro"><div><span className="eyebrow">THE BEAUTY ATELIER</span><h2>Beauty is in<br/><em>the details.</em></h2></div><Link href="/contact" aria-label="Contact the studio" className="footer-circle"><ArrowUpRight size={30}/></Link></div>
  <div className="footer-grid">
   <div className="oj-footer-brand"><Brand footer/><p>Beauty, considered. Artistry, celebrated.</p></div>
   <div><b>EXPLORE</b><Link href="/gallery">Our Work</Link><Link href="/about">Our Story</Link></div>
   <div><b>VISIT</b><Link href="/contact">Get in Touch</Link><a href="https://wa.me/2349027506846" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a><span>Based in Nigeria</span></div>
   <div><b>FOLLOW ALONG</b><span>Social links coming soon.</span></div>
  </div>
  <div className="footer-bottom"><span>© {new Date().getFullYear()} OJUEWA</span><span>MADE WITH INTENTION</span></div>
 </footer>;
}
export function ArrowLink({href,children}:{href:string;children:React.ReactNode}){return <Link className="text-link" href={href}>{children} <ArrowUpRight size={19}/></Link>}
