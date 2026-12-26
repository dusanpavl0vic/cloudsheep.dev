import { Chakra_Petch, IBM_Plex_Sans, JetBrains_Mono } from 'next/font/google'

const display = Chakra_Petch({
  subsets: ['latin', 'latin-ext'],
  weight: ['700'],
  variable: '--font-chakra',
  display: 'swap',
})
const body = IBM_Plex_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-plex',
  display: 'swap',
})
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  preload: false,
})

export const fontVariables = `${display.variable} ${body.variable} ${mono.variable}`
