export const styles = {
  panel: 'grid h-full border border-line bg-card lg:grid-cols-2',
  copy: 'flex flex-col items-start justify-center gap-4.5 p-[clamp(22px,3.4vw,48px)]',
  text: 'max-w-[520px] text-[17px]',
  points: 'flex flex-col gap-2.5',
  point:
    "relative pl-7 text-[15.5px] text-hd before:absolute before:top-[0.36em] before:left-0.5 before:h-2 before:w-3.5 before:-rotate-45 before:border-b-2 before:border-l-2 before:border-acc before:content-['']",
  footer: 'flex w-full flex-wrap items-center justify-between gap-3.5 pt-1.5',
  tech: 'flex gap-1.5',
  visual:
    'dot-grid grid place-items-center border-t border-line bg-bg p-[clamp(20px,3vw,40px)] lg:border-t-0 lg:border-l',
  art: 'h-auto w-full max-w-[420px]',
  steps: 'border-t border-line bg-bg px-[clamp(20px,3vw,40px)] py-3 lg:border-t-0 lg:border-l',
  step: 'grid grid-cols-[44px_minmax(0,1fr)] gap-3.5 border-b border-line py-4 last:border-b-0',
  stepNumber:
    'grid size-10 place-items-center border border-line bg-card font-mono text-[12.5px] font-medium text-acc',
  stepTitle: 'font-bold text-hd',
  stepText: 'text-[14.5px] leading-normal',
  stepOut: 'mt-1 font-mono text-[12px] text-tx-3',
}
