import { Chip } from '@/components/ui/Chip'
import { GlyphTile, type GlyphName } from '@/components/ui/Glyph'
import type { Dictionary } from '@/i18n'
import { cx } from '@/lib/cx'
import { styles } from './ContactForm.styles'
import { LAUNCHES, NEEDS, STAGES, type Brief, type CallDay, type Need } from './ContactForm.utils'

interface StepProps {
  t: Dictionary['contact']
  brief: Brief
  update: (patch: Partial<Brief>) => void
}

const NEED_GLYPHS: Record<Need, GlyphName> = {
  web: 'web',
  embedded: 'chip',
  linux: 'terminal',
  robotics: 'robot',
  algorithms: 'growth',
  other: 'chat',
}

export const NeedStep = ({ t, brief, update }: StepProps) => (
  <fieldset>
    <legend className={styles.legend}>{t.needTitle}</legend>
    <div className={styles.needs}>
      {NEEDS.map((need) => (
        <button
          key={need}
          type="button"
          aria-pressed={brief.need === need}
          onClick={() => update({ need })}
          className={cx(styles.need, brief.need === need && styles.needOn)}
        >
          <GlyphTile name={NEED_GLYPHS[need]} />
          <span className="flex min-w-0 flex-col">
            <b className={styles.needTitle}>{t.needs[need].title}</b>
            <span className={styles.needText}>{t.needs[need].text}</span>
          </span>
        </button>
      ))}
    </div>
  </fieldset>
)

export const PlanStep = ({ t, brief, update }: StepProps) => (
  <div className={styles.stack}>
    <fieldset>
      <legend className={styles.legend}>{t.stageTitle}</legend>
      <div className={styles.chips}>
        {STAGES.map((stage) => (
          <Chip key={stage} selected={brief.stage === stage} onClick={() => update({ stage })}>
            {t.stages[stage]}
          </Chip>
        ))}
      </div>
    </fieldset>
    <fieldset>
      <legend className={styles.legend}>{t.launchTitle}</legend>
      <div className={styles.chips}>
        {LAUNCHES.map((launch) => (
          <Chip key={launch} selected={brief.launch === launch} onClick={() => update({ launch })}>
            {t.launches[launch]}
          </Chip>
        ))}
      </div>
    </fieldset>
  </div>
)

export const DetailsStep = ({
  t,
  brief,
  update,
  callDays,
}: StepProps & { callDays: readonly CallDay[] }) => (
  <div className={styles.stack}>
    <fieldset>
      <legend className={styles.legend}>{t.detailsTitle}</legend>
      <div className={styles.fields}>
        <label className={styles.label}>
          {t.name}
          <input
            name="name"
            autoComplete="name"
            value={brief.name}
            onChange={(event) => update({ name: event.target.value })}
            className="field-control font-normal"
          />
        </label>
        <label className={styles.label}>
          {t.message}
          <textarea
            name="message"
            rows={6}
            value={brief.message}
            onChange={(event) => update({ message: event.target.value })}
            className="field-control resize-y py-3 font-normal"
          />
        </label>
      </div>
    </fieldset>
    <fieldset>
      <legend className={styles.callTitle}>{t.call}</legend>
      <p className={styles.callHint}>{t.callHint}</p>
      <div className={styles.days}>
        {callDays.map((day) => (
          <div key={day.label}>
            <p className={styles.day}>{day.label}</p>
            <div className={styles.chips}>
              {day.slots.map((slot) => (
                <Chip
                  key={slot.value}
                  selected={brief.call === slot.value}
                  aria-label={slot.value}
                  onClick={() => update({ call: brief.call === slot.value ? '' : slot.value })}
                  className="px-3 font-mono text-[13px]"
                >
                  {slot.label}
                </Chip>
              ))}
            </div>
          </div>
        ))}
      </div>
    </fieldset>
  </div>
)
