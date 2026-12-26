export const styles = {
  grid: 'grid items-start gap-x-[clamp(32px,5vw,64px)] gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]',
  copy: 'flex flex-col gap-7',
  degree: 'flex items-center gap-3.5 border border-line bg-white p-4',
  degreeTitle: 'block text-[15px] text-hd',
  degreeText: 'text-[14px] leading-snug',
  panel: 'reveal border border-line bg-card shadow-[10px_-10px_0_var(--color-mute)]',
  panelHead: 'flex flex-wrap items-center justify-between gap-2.5 border-b border-line px-5 py-3.5',
  panelName: 'font-mono text-[12.5px] text-tx-3',
  passed: 'inline-flex items-center gap-2 text-[14px] font-semibold text-ok',
  counts: 'grid grid-cols-2 gap-px bg-line md:grid-cols-4',
  count: 'flex flex-col-reverse justify-end gap-1.5 bg-card px-5 py-[clamp(18px,2vw,26px)]',
  countLabel: 'text-[14px] leading-snug',
  countValue:
    'font-display text-[clamp(34px,1.6vw+20px,44px)] leading-none font-bold text-hd tabular-nums',
  checks: 'border-t border-line p-5',
  checksTitle: 'font-sans text-[15px] font-semibold',
  check:
    'relative grid grid-cols-[minmax(0,1fr)_minmax(40px,160px)] items-center gap-4 border-b border-line py-3 text-[14.5px] last:border-b-0 last:pb-0',
  bar: 'reveal-bar h-2 bg-ok',
}
