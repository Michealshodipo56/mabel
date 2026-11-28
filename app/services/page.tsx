import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {treatmentCategories,treatments,formatNaira} from '@/lib/catalog';
import '../booking.css';
export const metadata={title:'Our Beauty Services'};
export default function Services(){
 return <div className="inner-page sc-menu">
  <div className="page-header"><span className="eyebrow">OJUEWA / THE FULL BEAUTY MENU</span><h1>What can we<br/><em>do for you?</em></h1><p>Browse treatments with inspiring imagery, prices where available, and booking links. These images illustrate treatments and are not OJUEWA client results.</p></div>
  {treatmentCategories.map((category,i)=><section className="sc-category" key={category.id} id={category.id}>
   <div className="sc-category-title"><span>0{i+1} / OUR SERVICES</span><h2>{category.name}</h2><p>{category.description}</p></div>
   <div className="sc-grid">{treatments.filter(t=>t.category===category.id).map(t=><article className="sc-card" key={t.id}>
    <div className="sc-card-image" style={{backgroundImage:'url('+t.image+')'}} role="img" aria-label={t.name+' inspiration photo'}/>
    <div className="sc-card-body"><span className="sc-card-category">{category.name.toUpperCase()}</span><h3>{t.name}</h3><p>{t.description}</p>
    {!t.confirmed&&<small className="sc-card-unconfirmed">Service availability requires confirmation</small>}
    <div className="sc-card-footer"><strong>{formatNaira(t.priceNgn)}</strong><Link href={'/book?service='+encodeURIComponent(t.id)}>SELECT SERVICE <ArrowUpRight size={17}/></Link></div></div>
   </article>)}</div>
  </section>)}
  <p className="sc-note">Editorial inspiration photography — not documented OJUEWA work. Prices and unconfirmed offerings require verification with the studio. Preferred times are booking requests, not confirmed available slots.</p>
 </div>
}