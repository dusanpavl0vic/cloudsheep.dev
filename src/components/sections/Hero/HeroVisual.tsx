import { Arrow } from '@/components/ui/Arrow'
import { StatusDot } from '@/components/ui/Tag'
import { PROJECTS } from '@/content/projects'
import { getDictionary, plural, type Locale } from '@/i18n'
import { cx } from '@/lib/cx'
import { styles } from './HeroVisual.styles'

const BARS = [38, 52, 44, 61, 57, 70, 64, 78, 72, 85, 80, 92, 88, 96]

/** Dve periode više nego što staje na ekran, pa pomeranje za periodu izgleda beskonačno. */
const SQUARE_WAVE = `M0 60${'v-44h28v44h52'.repeat(6)}`

/** Ukrasni kolaž: aplikacija, osciloskop i terminal. Sakriven od čitača ekrana. */
export const HeroVisual = ({ locale }: { locale: Locale }) => {
  const { hero } = getDictionary(locale)
  const { terminal } = hero
  const stats = [
    [hero.leader, hero.car],
    [hero.gap, '+1.8s'],
    [hero.events, '240'],
  ]
  const lines = [
    ['whoami', terminal.who],
    ['stack', terminal.stack],
    ['ls ./projects', plural(locale, PROJECTS.length, terminal.projects)],
  ]
  return (
    <div className={styles.root} aria-hidden="true">
      <div className={styles.window}>
        <div className={styles.bar}>
          <span className={styles.barDot} />
          <span className={styles.barDot} />
          <span className={styles.barUrl}>race-state/live</span>
        </div>
        <div className={styles.windowBody}>
          <div className={styles.windowTitle}>
            <b className="text-hd">{hero.race}</b>
            <span className={styles.mono}>{hero.lap}</span>
          </div>
          <div className={styles.stats}>
            {stats.map(([label, value]) => (
              <div key={label} className={styles.stat}>
                <span className={styles.statLabel}>{label}</span>
                <b className={styles.statValue}>{value}</b>
              </div>
            ))}
          </div>
          <div className={styles.bars}>
            {BARS.map((height, index) => (
              <span
                key={index}
                className={cx(styles.barItem, index === BARS.length - 1 ? 'bg-blue' : 'bg-line')}
                style={{ height: `${height}%`, animationDelay: `${index * -0.37}s` }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className={styles.scope}>
        <div className={styles.scopeHead}>
          <span>{hero.scope}</span>
          <StatusDot tone="dark" />
        </div>
        <svg viewBox="0 0 240 76" className={styles.scopeScreen}>
          <path d={SQUARE_WAVE} className={styles.wave} />
        </svg>
      </div>

      <div className={styles.terminal}>
        {lines.map(([command, output]) => (
          <p key={command}>
            <span className="text-sky">{command}</span> <Arrow size={11} /> {output}
          </p>
        ))}
      </div>
    </div>
  )
}
