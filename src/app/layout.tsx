import type { Metadata } from 'next'
import Script from 'next/script'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CalendlyScript } from '@/components/Calendly'
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { SpeedInsights as VercelSpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  metadataBase: new URL('https://lasvegasstriphighrises.com'),
  title: {
    default: 'Las Vegas Strip High-Rise Condos for Sale | Guide',
    template: '%s | Las Vegas Strip Highrises',
  },
  description:
    'Las Vegas Strip high-rise condos: tower-by-tower medians, dues and rental rules, with Dr. Jan Duffy, REALTOR® · 702-299-6607.',
  keywords: ['Las Vegas Strip high-rise condos', 'Turnberry Place condos', 'Palms Place Las Vegas', 'Panorama Towers', 'One Las Vegas', 'Strip condos for sale'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://lasvegasstriphighrises.com',
    siteName: 'Las Vegas Strip Highrises',
    title: 'Las Vegas Strip High-Rise Condos for Sale | Guide',
    description:
      'Las Vegas Strip high-rise condo expert — Panorama Towers, Waldorf Astoria & more. Dr. Jan Duffy · 702-299-6607.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Las Vegas Strip high-rise condos — Dr. Jan Duffy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Las Vegas Strip High-Rise Condos For Sale',
    description:
      'Expert guidance on Strip high-rise condos — Panorama Towers & more. Dr. Jan Duffy · 702-299-6607.',
    images: ['/opengraph-image'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-gray-950">
        <Header />
        <div className="flex-1">{children}</div>
        <Script src="/ads-conversions.js" strategy="afterInteractive" />
        {/* Follow Up Boss pixel (Widget Tracker WT-XQHVYQWW), live domains only */}
        <Script id="fub-widget-tracker" strategy="afterInteractive">{`
if(location.hostname.slice(-11)!==".vercel.app"&&location.hostname!=="localhost"){(function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function()
{(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"),
(t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i;
e.parentNode.insertBefore(t,e);})
(window,"https://widgetbe.com/agent",document,"widgetTracker");
window.widgetTracker("create", "WT-XQHVYQWW");
window.widgetTracker("send", "pageview");}
        `}</Script>
        <Footer />
        <CalendlyScript />
        <VercelAnalytics />
        <VercelSpeedInsights />
      </body>
    </html>
  )
}
