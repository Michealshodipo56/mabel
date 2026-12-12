import { ContactForm } from '@/components/Interactive';
import { ArrowUpRight } from 'lucide-react';

export const metadata = { title: 'Contact' };

const whatsappHref = 'https://wa.me/2349027506846';

export default function Contact() {
  return (
    <div className="inner-page">
      <div className="page-header">
        <span className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</span>
        <h1>Let's talk<br /><em>beauty.</em></h1>
        <p>Have a question, a special event, or a beauty look in mind? Send a message to the studio.</p>
      </div>
      <div className="contact-layout">
        <div>
          <h2 style={{ fontSize: 75 }}>Your next look<br /><em>begins here.</em></h2>
          <p>Chat directly with the studio on WhatsApp, use the inquiry form, or visit our booking page to request an appointment.</p>
          <a className="button button-dark" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
