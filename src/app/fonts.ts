import { Noto_Sans_TC, Space_Mono } from 'next/font/google'

export const space_mono = Space_Mono({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-space-mono',
})

export const noto_sans_tc = Noto_Sans_TC({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-noto-sans-tc',
})