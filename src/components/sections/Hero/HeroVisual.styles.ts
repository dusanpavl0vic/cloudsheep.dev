export const styles = {
  root: 'relative mx-auto aspect-[6/7] min-h-[400px] sm:aspect-[6/5.4] sm:min-h-0 w-full max-w-[600px] text-[13px]',
  mono: 'font-mono text-[11px] text-tx-3',
  window:
    'absolute top-[6%] left-0 w-[86%] border border-line bg-card shadow-[10px_-10px_0_var(--color-plate)]',
  bar: 'flex h-8 items-center gap-1.5 border-b border-line bg-mute px-3',
  barDot: 'size-2 bg-line-2',
  barUrl: 'ml-2 font-mono text-[11px] text-tx-3',
  windowBody: 'flex flex-col gap-2.5 p-3.5',
  windowTitle: 'flex items-baseline justify-between gap-2 text-[14px]',
  stats: 'grid grid-cols-3 gap-2',
  stat: 'flex flex-col border border-line px-2.5 py-2 leading-tight',
  statLabel: 'text-[11px] text-tx-3',
  statValue: 'text-[15px] text-hd',
  bars: 'flex h-[clamp(64px,14vw,112px)] items-end gap-[5px] border-t border-line pt-2 lg:h-[clamp(70px,8vw,112px)]',
  barItem: 'flex-1 origin-bottom animate-[bar_4.8s_ease-in-out_infinite]',
  scope:
    'animate-float absolute right-0 bottom-[21%] w-[44%] border border-on-navy-line bg-navy-up p-3 text-on-navy shadow-[8px_-8px_0_var(--color-blue)]',
  scopeHead: 'flex items-center justify-between font-mono text-[11px]',
  scopeScreen:
    'dot-grid mt-2 w-full overflow-hidden border border-on-navy-line [--dot-color:rgb(144_202_249/0.2)]',
  wave: 'animate-[scope_1.6s_linear_infinite] fill-none stroke-ok-dark [stroke-width:2.5]',
  terminal:
    'absolute bottom-0 left-[3%] w-[74%] bg-navy px-4 py-3 font-mono text-[clamp(10.5px,0.5vw+6px,12.5px)] leading-[1.75] text-on-navy shadow-[-8px_8px_0_-1px_var(--color-bg),-8px_8px_0_0_var(--color-line-2)]',
}
