import Script from 'next/script'
import { Fraunces } from 'next/font/google'
import CookieConsent from '@/components/CookieConsent'

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-genty',
  display: 'swap',
})

export default function SiteShell({
  lang,
  children,
}: {
  lang: 'sv' | 'en'
  children: React.ReactNode
}) {
  return (
    <html lang={lang} className={fraunces.variable}>
      <head>
        {/* Consent Mode v2 default: deny all before any Google tag loads */}
        <Script id="consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              'ad_storage': 'denied',
              'ad_user_data': 'denied',
              'ad_personalization': 'denied',
              'analytics_storage': 'denied'
            });
          `}
        </Script>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-E9TS1S6Q1E"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-E9TS1S6Q1E');
          `}
        </Script>
      </head>
      <body className="bg-background antialiased">
        {children}
        <CookieConsent lang={lang} />
      </body>
    </html>
  )
}
