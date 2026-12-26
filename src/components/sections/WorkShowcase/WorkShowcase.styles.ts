export const styles = {
  player: 'group/player mt-block',
  playerPaused: '[&_[data-progress]]:[animation-play-state:paused]',
  controls: 'flex items-stretch border-y border-on-navy-line',
  toggle:
    'grid w-13 flex-none place-items-center border-r border-on-navy-line text-white hover:bg-navy-up',
  tabs: 'scrollbar-none grid min-w-0 flex-1 grid-cols-[repeat(4,minmax(210px,1fr))] overflow-x-auto',
  tab: 'relative flex flex-col gap-1 border-r border-on-navy-line px-5 pt-4.5 pb-5 text-left transition-colors hover:bg-navy',
  tabActive: 'bg-navy',
  // Zaustavlja se kad je miš ili fokus u sekciji, da se tekst ne promeni dok ga neko čita.
  progress:
    'absolute inset-x-0 top-0 h-0.5 origin-left animate-[grow-x_8s_linear_both] bg-blue group-focus-within/player:[animation-play-state:paused] group-hover/player:[animation-play-state:paused]',
  tabNumber: 'font-mono text-[12px] text-sky',
  tabName: 'font-display text-[18px] leading-tight font-bold text-on-navy',
  tabCategory: 'text-[13px] text-on-navy-dim',
  panels: 'mt-[clamp(32px,4vw,52px)] grid',
  panel: 'col-start-1 row-start-1 min-w-0',
  project: 'grid items-center gap-x-[clamp(32px,4vw,64px)] gap-y-10 lg:grid-cols-2',
  copy: 'flex min-w-0 flex-col items-start gap-4.5',
  meta: 'font-mono text-[12.5px] text-sky',
  title: 'text-[clamp(30px,2vw+20px,50px)] leading-[1.05] tracking-[-0.016em] text-white',
  text: 'max-w-[560px] text-[16.5px] leading-[1.7]',
  result:
    'flex w-full flex-wrap items-baseline gap-x-3.5 gap-y-1 border-y border-on-navy-line py-4',
  resultLabel: 'font-mono text-[12.5px] text-ok-dark',
  actions: 'flex flex-wrap gap-4 pt-1.5',
}
