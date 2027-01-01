import './globals.css'
import { Inter } from 'next/font/google'
import { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { ThemeSync } from './components/ThemeSync'
import { themeBootScript } from '@/lib/theme'
import { noto_sans_tc, space_mono } from './fonts'

const inter = Inter({ subsets: ['latin'] })
const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION

export const metadata: Metadata = {
  metadataBase: new URL('https://wei4r.com'),
  title: {
    default: 'wei4r',
    template: '%s · wei4r',
  },
  description: 'Personal website of wei4r.',
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className={`${inter.className} ${space_mono.variable} ${noto_sans_tc.variable}`}>
        <ThemeSync />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
