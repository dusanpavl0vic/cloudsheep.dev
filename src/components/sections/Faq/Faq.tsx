import { JsonLd } from '@/components/ui/JsonLd'
import { Section, TwoTone } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { getDictionary, type Locale } from '@/i18n'
import { faqJsonLd } from '@/lib/jsonLd'
import { SITE } from '@/lib/site'
import { ToggleAll } from './ToggleAll'
import { styles } from './Faq.styles'

const LIST_ID = 'faq-list'

export const Faq = ({ locale }: { locale: Locale }) => {
  const { faq: t } = getDictionary(locale)
  return (
    <Section id="faq" labelledBy="faq-title">
      <JsonLd data={faqJsonLd(t.items)} />
      <div className={styles.grid}>
        <div>
          <div className={styles.head}>
            <h2 id="faq-title" className="text-h2">
              <TwoTone parts={t.title} />
            </h2>
            <ToggleAll listId={LIST_ID} expand={t.expand} collapse={t.collapse} />
          </div>
          <div id={LIST_ID} className={styles.list}>
            {t.items.map((item, index) => (
              <details key={item.q} open={index === 0} className={styles.item}>
                <summary className={styles.question}>
                  <h3 className={styles.questionText}>{item.q}</h3>
                  <span className={styles.plus} aria-hidden="true" />
                </summary>
                <p className={styles.answer}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
        <aside className={styles.chat}>
          <div className={styles.chatHead}>
            <span className={styles.avatar} aria-hidden="true">
              DP
            </span>
            <p className={styles.chatName}>
              <b className="block text-hd">Dušan</b>
              {t.replies}
            </p>
          </div>
          <p className={styles.bubbleIn}>{t.chatQuestion}</p>
          <p className={styles.bubbleOut}>{t.chatAnswer}</p>
          <div className={styles.chatFoot}>
            <span>{t.still}</span>
            <TextLink href={`mailto:${SITE.email}`}>{t.ask}</TextLink>
          </div>
        </aside>
      </div>
    </Section>
  )
}
