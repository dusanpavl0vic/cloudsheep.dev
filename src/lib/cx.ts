/** Spaja klase i preskače prazne: `cx('a', on && 'b')`. */
export const cx = (...parts: (string | false | null | undefined)[]): string =>
  parts.filter(Boolean).join(' ')
