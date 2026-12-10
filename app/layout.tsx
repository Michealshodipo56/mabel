import type {Metadata} from 'next';
import {Header,Footer} from '@/components/SiteChrome';
import './globals.css';
import './interior.css';
import './brand.css';
import './mobile-fixes.css';
const socialTitle = "OJUEWA | Beauty Studio";
const socialDescription = "Explore makeup artistry, hairstyling, nails, pedicures and lashes, and request an appointment at OJUEWA.";
const socialImage = {
  url: "https://mabel-beta.vercel.app/social-preview.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "OJUEWA: Your beauty. Our artistry. An arrangement of makeup essentials.",
};

export const metadata: Metadata = {
  title: { default: "OJUEWA — Your Beauty. Our Artistry.", template: "%s | OJUEWA" },
  description: "Explore makeup artistry, hairstyling, manicures and pedicures at OJUEWA. Discover the beauty atelier and request your next appointment.",
  openGraph: {
    type: "website",
    siteName: "OJUEWA",
    url: "https://mabel-beta.vercel.app/",
    title: socialTitle,
    description: socialDescription,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: socialDescription,
    images: [socialImage],
  },
};

export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>}