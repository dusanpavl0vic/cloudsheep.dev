import type { ArtName } from '@/components/ui/Art'
import type { GlyphName } from '@/components/ui/Glyph'
import type { TechId } from './tech'

export type DisciplineId = 'web' | 'embedded' | 'linux' | 'robotics' | 'algorithms'

export const DISCIPLINES: readonly {
  id: DisciplineId
  glyph: GlyphName
  art: ArtName
  tech: readonly TechId[]
  /** Gde vodi glavni link: na projekte ili na kalkulatore. */
  link: 'projects' | 'tools'
}[] = [
  {
    id: 'web',
    glyph: 'web',
    art: 'web',
    tech: ['nextdotjs', 'react', 'dotnet', 'postgresql'],
    link: 'projects',
  },
  {
    id: 'embedded',
    glyph: 'chip',
    art: 'embedded',
    tech: ['c', 'cplusplus', 'espressif', 'mqtt'],
    link: 'tools',
  },
  {
    id: 'linux',
    glyph: 'terminal',
    art: 'linux',
    tech: ['linux', 'c', 'raspberrypi', 'docker'],
    link: 'projects',
  },
  {
    id: 'robotics',
    glyph: 'robot',
    art: 'robotics',
    tech: ['python', 'opencv', 'cplusplus'],
    link: 'projects',
  },
  {
    id: 'algorithms',
    glyph: 'growth',
    art: 'algorithms',
    tech: ['cplusplus', 'go', 'python'],
    link: 'projects',
  },
]
