import { ContactForm } from '@/components/Interactive';
import { ArrowUpRight, Asterisk, MessageCircle } from 'lucide-react';
import { services, gallery } from '@/lib/data';
import { treatments } from '@/lib/catalog';

export const metadata = { title: 'Contact' };

export default async function Contact({ searchParams }: { searchParams: Promise<{ service?: string; look?: string }> }) {
  const query = await searchParams;
  const interest = services.find(service => service.id === query.service);
  const treatment = treatments.find(item => item.id === query.service);
  const reference = gallery.find(look => look.id === query.look && look.category === interest?.id);
  const initialMessage = reference ? 'Hello OJUEWA, I’m interested in the look “' + reference.title + '”. Could we discuss it?' : (interest || treatment) ? 'Hello OJUEWA, I’d like to know more about ' + (treatment?.name ?? interest?.name) + '.' : '';
  const whatsapp = new URL('https://wa.me/2349027506846');
  if (initialMessage) whatsapp.searchParams.set('text', initialMessage);
  return (
    <div className="inner-page oj-inner oj-contact-page">
      <div className="contact-desk-grid">
        <section className="desk-info" aria-labelledby="contact-title">
          <div className="desk-info-top">
            <span className="studio-eyebrow">THE BEAUTY ATELIER / CONTACT</span>
            <Asterisk className="desk-mark" size={27} aria-hidden="true"/>
          </div>
          <div className="desk-copy">
            <h1 id="contact-title">The contact desk.</h1>
            <p>Have a beauty reference, an occasion, or a question in mind? Tell us what you’re looking for.</p>
          </div>
          <a className="desk-whatsapp" href={whatsapp.href} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={23} aria-hidden="true"/><span><strong>Chat on WhatsApp</strong><small>0902 750 6846</small></span><ArrowUpRight size={19} aria-hidden="true"/>
          </a>
          <figure className="desk-photo"><img src="/work/08.webp" alt="Editorial reference of a red manicure being finished" width={1100} height={733} loading="lazy"/><figcaption>THE BEAUTY DESK / EDITORIAL REFERENCE</figcaption></figure>
        </section>
        <section className="desk-letter" aria-labelledby="write-title">
          <div className="desk-letter-top"><span className="studio-eyebrow">CORRESPONDENCE / 01</span><span>OJUEWA</span></div>
          <h2 id="write-title">Write to us.</h2>
          <p>Share your idea in your own words, and leave an email address the studio can use to reply.</p>
          {reference && <div className="desk-reference"><img src={reference.image} alt="" /><div><small>YOUR SELECTED REFERENCE</small><strong>{reference.title}</strong></div></div>}
          <ContactForm key={initialMessage} initialMessage={initialMessage}/>
          <p className="desk-footnote">For a direct conversation, WhatsApp is also available. This is a general inquiry, not a reservation.</p>
        </section>
      </div>
    </div>
  );
}
