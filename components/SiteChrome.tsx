'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState} from 'react';
import {ArrowUpRight,Menu,X,MessageCircle,Mail,CalendarDays} from 'lucide-react';

function Brand({footer=false}:{footer?:boolean}){
 return <Link href="/" className={'oj-wordmark '+(footer?'oj-wordmark-footer':'oj-wordmark-header')} aria-label="OJUEWA Beauty Atelier home">
  <img className="oj-wordmark-icon" src="/ojuewa-oj-mark.svg" width={50} height={50} alt="" aria-hidden="true"/>
  <span className="oj-wordmark-type"><img className="oj-wordmark-name" src="/ojuewa-oj-wordmark.svg" width={818} height={137} alt="" aria-hidden="true"/><small>BEAUTY ATELIER</small></span>
 </Link>;
}
export function Header(){
 const [open,setOpen]=useState(false);
 const path=usePathname();
 return <header className={path==='/'?"site-header":"site-header site-header-interior"}><div className="header-inner">
 <div onClick={()=>setOpen(false)}><Brand/></div>
 <nav aria-label="Main navigation" className={open?'nav open':'nav'}>{[['/','Home'],['/services','Services'],['/gallery','Our Work'],['/about','Our Story'],['/contact','Contact']].map(([href,label])=><Link key={href} href={href} className={path===href?'active':''} onClick={()=>setOpen(false)}>{label}</Link>)}<Link className="nav-mobile-book" href="/book" onClick={()=>setOpen(false)}>Book appointment ↗</Link></nav>
 <Link className="nav-book" href="/book">BOOK AN APPOINTMENT <ArrowUpRight size={16}/></Link>
 <button type="button" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} className="menu-toggle" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 </div></header>;
}
export function Footer(){
 const path=usePathname();
 if(path==='/') return <footer className="be-footer">
   <div className="be-footer-nav"><h2>Beauty is in<br/><em>the details.</em></h2>
     <nav aria-label="Studio"><Link href="/services">Services</Link><Link href="/about">About</Link><Link href="/gallery">Gallery</Link></nav>
     <nav aria-label="Appointments"><Link href="/contact">Contact</Link><Link href="/book">Appointments</Link></nav>
     <div className="be-social"><a href="https://wa.me/2349027506846" aria-label="WhatsApp"><MessageCircle/></a><Link href="/contact" aria-label="Send an enquiry"><Mail/></Link><Link href="/book" aria-label="Book a session"><CalendarDays/></Link></div></div>
   <div className="be-footer-base"><Brand footer/><small>© {new Date().getFullYear()} OJUEWA Beauty Atelier. All rights reserved.</small></div>
 </footer>;
 return <footer className="site-footer">
  <div className="footer-intro"><div><span className="eyebrow">THE BEAUTY ATELIER</span><h2>Beauty is in<br/><em>the details.</em></h2></div><Link href="/book" aria-label="Book appointment" className="footer-circle"><ArrowUpRight size={30}/></Link></div>
  <div className="footer-grid">
   <div className="oj-footer-brand"><Brand footer/><p>Beauty, considered. Artistry, celebrated.</p></div>
   <div><b>EXPLORE</b><Link href="/services">Our Services</Link><Link href="/gallery">The Gallery</Link><Link href="/about">Our Story</Link></div>
   <div><b>VISIT</b><Link href="/book">Book an Appointment</Link><Link href="/contact">Get in Touch</Link><span>Based in Nigeria</span></div>
   <div><b>FOLLOW ALONG</b><span>Social links coming soon.</span></div>
  </div>
  <div className="footer-bottom"><span>© {new Date().getFullYear()} OJUEWA</span><span>MADE WITH INTENTION</span></div>
 </footer>;
}
export function ArrowLink({href,children}:{href:string;children:React.ReactNode}){return <Link className="text-link" href={href}>{children} <ArrowUpRight size={19}/></Link>}
