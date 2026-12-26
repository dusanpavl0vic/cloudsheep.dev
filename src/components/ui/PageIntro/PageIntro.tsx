import type { ReactNode } from 'react'
import { Heading } from '@/components/ui/Section'

interface PageIntroProps {
  parts: readonly string[]
  eyebrow?: string
  text?: string
  children?: ReactNode
}

/** Prvi blok unutrašnjih stranica: naslov `h1` i ono što odmah sledi. */
export const PageIntro = ({ parts, eyebrow, text, children }: PageIntroProps) => (
  <section className="pt-page">
    <div className="page-container">
      <Heading as="h1" parts={parts} eyebrow={eyebrow} text={text} />
      {children}
    </div>
  </section>
)
