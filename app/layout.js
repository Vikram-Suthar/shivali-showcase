import './globals.css'
import { Providers } from './providers'
import { siteConfig } from '../config/site'
import Navbar from '../components/site/Navbar'
import Footer from '../components/site/Footer'
import WhatsAppFloat from '../components/site/WhatsAppFloat'
import ScrollToTop from '../components/site/ScrollToTop'

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://shivalirestaurant.in'),
  title: {
    default: `${siteConfig.name} · ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.seo.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    title: `${siteConfig.name} · ${siteConfig.tagline}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.seo.ogImage, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.seo.ogImage],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: '/favicon.ico',
  },
}

export const viewport = {
  themeColor: '#6B0E1A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: siteConfig.name,
    image: siteConfig.seo.ogImage,
    telephone: siteConfig.phone,
    priceRange: siteConfig.stats.priceRange,
    servesCuisine: ['Gujarati', 'North Indian', 'South Indian', 'Chinese', 'Jain', 'Rajasthani'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.pincode,
      addressCountry: siteConfig.address.country,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: siteConfig.stats.rating,
      reviewCount: siteConfig.stats.reviews,
    },
    openingHours: 'Mo-Su 10:00-23:00',
    url: process.env.NEXT_PUBLIC_BASE_URL,
  }

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="bg-background text-foreground antialiased">
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  )
}
