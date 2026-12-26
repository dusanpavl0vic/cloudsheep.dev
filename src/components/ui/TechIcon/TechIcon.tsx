import { TECH, type TechId } from '@/content/tech'
import { styles } from './TechIcon.styles'

interface TechIconProps {
  id: TechId
  size?: number
}

/** Logo iz `public/tech.svg`. Jedan fajl za sve logotipe, pa HTML ostaje mali. */
export const TechIcon = ({ id, size = 20 }: TechIconProps) => (
  <svg
    width={size}
    height={size}
    className={styles.icon}
    style={{ color: TECH[id].color }}
    aria-hidden="true"
  >
    <use href={`/tech.svg#${id}`} />
  </svg>
)

/** Logo na beloj pločici. Naziv dobijaju i čitači ekrana. */
export const TechTile = ({ id, size = 16 }: TechIconProps) => (
  <span className={styles.tile} title={TECH[id].name} style={{ width: size * 2, height: size * 2 }}>
    <TechIcon id={id} size={size} />
    <span className="sr-only">{TECH[id].name}</span>
  </span>
)
