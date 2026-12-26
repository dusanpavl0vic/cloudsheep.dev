import { GLYPHS, type GlyphName } from './Glyph.paths'
import { styles } from './Glyph.styles'

interface GlyphProps {
  name: GlyphName
  size?: number
}

export const Glyph = ({ name, size = 22 }: GlyphProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={styles.svg} aria-hidden="true">
    <path d={GLYPHS[name].ink} className={styles.ink} />
    <path d={GLYPHS[name].accent} className={styles.accent} />
  </svg>
)

/** Ikonica na maloj pomerenoj ploči. */
export const GlyphTile = ({ name, size = 22 }: GlyphProps) => (
  <span className={styles.tile} style={{ width: size + 20, height: size + 20 }}>
    <Glyph name={name} size={size} />
  </span>
)
