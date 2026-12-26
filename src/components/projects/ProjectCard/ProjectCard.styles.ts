export const styles = {
  root: 'lift grid border border-line bg-card text-hd lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]',
  copy: 'flex min-w-0 flex-col gap-3 p-[clamp(20px,3vw,36px)]',
  head: 'flex flex-wrap items-center gap-x-3 gap-y-2',
  meta: 'font-mono text-[12px] text-tx-3',
  title: 'text-[clamp(25px,1.4vw+18px,38px)] leading-tight',
  text: 'max-w-[520px] text-[15.5px] text-tx-2',
  foot: 'mt-auto flex flex-wrap items-center justify-between gap-3 pt-3',
  tech: 'flex flex-wrap gap-1.5',
  more: 'plate inline-flex min-h-10 items-center gap-1.5 px-4 text-[14.5px] font-semibold',
  system:
    'dot-grid flex flex-col justify-center gap-5 border-t border-line bg-bg p-[clamp(20px,2.6vw,32px)] lg:border-t-0 lg:border-l',
  nodes: 'grid grid-cols-4',
  node: 'relative flex min-w-0 flex-col items-center gap-2.5 text-center not-last:after:absolute not-last:after:top-[22px] not-last:after:left-[calc(50%+26px)] not-last:after:h-px not-last:after:w-[calc(100%-52px)] not-last:after:bg-line-2 not-last:after:content-[""]',
  nodeIcon:
    'grid size-11 place-items-center border border-line-2 bg-white shadow-[4px_-4px_0_var(--color-plate)]',
  nodeName: 'px-1 text-[12.5px] leading-tight font-semibold',
}
