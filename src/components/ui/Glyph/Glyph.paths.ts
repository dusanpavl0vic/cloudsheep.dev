/** Oštre ikonice iz CloudSheep v6 dizajna: `ink` je osnovna linija, `accent` plavi deo. */
export const GLYPHS = {
  web: { ink: 'M3 4h18v16H3z M3 9h18 M7 13h7 M7 16.5h4', accent: 'M14 16.5h3' },
  chip: {
    ink: 'M7 7h10v10H7z M10 3v4 M14 3v4 M10 17v4 M14 17v4 M3 10h4 M3 14h4 M17 10h4 M17 14h4',
    accent: 'M10 10h4v4h-4z',
  },
  terminal: { ink: 'M3 4h18v16H3z M7 9l3 3-3 3', accent: 'M12 15h5' },
  robot: {
    ink: 'M4 8h16v11H4z M12 8V4 M9 4h6 M2 12v4 M22 12v4',
    accent: 'M8 12h2v2H8z M14 12h2v2h-2z',
  },
  growth: { ink: 'M4 3v17h17', accent: 'M7 17h4v-4h4V8h4V4' },
  build: { ink: 'M5 3h4v4H5z M5 17h4v4H5z M7 7v10', accent: 'M15 3h4v4h-4z M17 7v4H7' },
  api: { ink: 'M8 6l-5 6 5 6 M16 6l5 6-5 6', accent: 'M13.5 5l-3 14' },
  clock: { ink: 'M3 3h18v18H3z', accent: 'M12 7v5h4' },
  shield: { ink: 'M12 3l8 3v7l-8 8-8-8V6z', accent: 'M8.5 12l2.5 2.5 4.5-5' },
  grid: { ink: 'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z', accent: 'M13 13h7v7h-7z' },
  status: { ink: 'M3 5h18v14H3z', accent: 'M6 13h3l2-4 2.5 7 1.5-4h3' },
  wave: { ink: 'M3 4v16h18', accent: 'M6 9h5l5 8h4' },
  divider: {
    ink: 'M9 2v3 M6 5h6v5H6z M9 10v4 M6 14h6v5H6z M9 19v3',
    accent: 'M9 12h11 M17 9l3 3-3 3',
  },
  led: { ink: 'M2 12h5 M7 6v12l9-6z M16 6v12 M16 12h6', accent: 'M14 4l3-3 M18 6l3-3' },
  battery: { ink: 'M3 7h15v10H3z M18 10h3v4h-3', accent: 'M6 10v4 M9.5 10v4' },
  mail: { ink: 'M3 5h18v14H3z', accent: 'M3 5l9 7 9-7' },
  chat: { ink: 'M4 5h16v11H9l-5 4z', accent: 'M8 10h8 M8 13h5' },
} as const

export type GlyphName = keyof typeof GLYPHS
