import { GalleryGrid } from '@/components/Interactive';
import { gallery, services } from '@/lib/data';

export const metadata = { title: 'Our Work — Beauty Gallery' };

export default async function Gallery({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const initialCategory = services.some(service => service.id === category) ? category : 'all';
  return (
    <div className="inner-page oj-inner oj-work-page">
      <header className="work-mast">
        <div className="work-title">
          <span className="studio-eyebrow">OJUEWA / THE VISUAL ARCHIVE</span>
          <h1>Our work.</h1>
          <p>Makeup, hair, nails, lashes and pedicure, explored through the details.</p>
        </div>
        <div className="work-mast-note">
          <div className="work-tally"><strong>{String(gallery.length).padStart(2, '0')}</strong><span>Editorial references<br />{services.length} beauty disciplines</span></div>
          <p>Inspiration photography, not verified OJUEWA client transformations. Select a discipline to explore the looks and treatment information.</p>
        </div>
      </header>
      <GalleryGrid key={initialCategory} initialCategory={initialCategory} showTreatmentGuide />
    </div>
  );
}
