import { SHAPES, type ArtName } from './Art.shapes'
import { styles } from './Art.styles'

interface ArtProps {
  name: ArtName
  className?: string
}

const PLATE_SHIFT = 7

export const Art = ({ name, className }: ArtProps) => {
  const { frames, lines, accent } = SHAPES[name]
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
      {frames.map(([x, y, width, height]) => (
        <rect
          key={`p${x}-${y}`}
          x={x + PLATE_SHIFT}
          y={y - PLATE_SHIFT}
          width={width}
          height={height}
          className={styles.plate}
        />
      ))}
      {frames.map(([x, y, width, height]) => (
        <rect key={`f${x}-${y}`} x={x} y={y} width={width} height={height} className={styles.ink} />
      ))}
      <path d={lines} className={styles.ink} />
      <path d={accent} className={styles.accent} />
    </svg>
  )
}
