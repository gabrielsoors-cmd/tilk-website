import Script from 'next/script'
import localFont from 'next/font/local'
import CookieConsent from '@/components/CookieConsent'

// Self-hosted (OFL-licensed, from @fontsource/fraunces): no request to
// Google Fonts, so visitors' IP addresses are not sent to Google for fonts.
const fraunces = localFont({
  src: [
    { path: '../app/fonts/fraunces-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../app/fonts/fraunces-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../app/fonts/fraunces-latin-500-italic.woff2', weight: '500', style: 'italic' },
    { path: '../app/fonts/fraunces-latin-600-italic.woff2', weight: '600', style: 'italic' },
  ],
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
