export const styles = {
  grid: 'mt-block grid gap-x-[clamp(24px,3vw,44px)] gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]',
  featured:
    'frame-outline relative flex min-h-[340px] flex-col gap-4 overflow-hidden bg-navy p-[clamp(24px,3vw,40px)] text-white transition-colors hover:bg-navy-up',
  number:
    'pointer-events-none absolute -right-1 -bottom-10 font-display text-[clamp(170px,17vw,250px)] leading-none font-bold text-transparent [-webkit-text-stroke:1px_rgb(144_202_249/0.22)]',
  featuredHead: 'relative flex flex-wrap items-center gap-3',
  featuredTag:
    'bg-sky px-2 py-0.5 text-[12px] font-bold tracking-[0.1em] text-night uppercase shadow-[3px_-3px_0_var(--color-blue)]',
  featuredMeta: 'font-mono text-[12.5px] text-on-navy',
  featuredTitle: 'relative text-[clamp(27px,1.6vw+17px,40px)] leading-[1.1] text-white',
  featuredLead: 'relative max-w-[460px] text-[16px] text-on-navy',
  featuredLink:
    'relative flex items-center gap-1.5 mt-auto pt-4 text-[15px] font-semibold text-sky',
  rows: 'flex flex-col border-t border-line',
  rowItem: 'flex-1 border-b border-line',
  row: 'group/row flex h-full items-center justify-between gap-5 bg-[linear-gradient(var(--color-mute),var(--color-mute))] bg-[length:0%_100%] bg-no-repeat px-2 py-5 text-hd transition-[background-size,padding] duration-500 ease-(--ease-out-soft) hover:bg-[length:100%_100%] hover:pl-5',
  rowText: 'flex min-w-0 flex-col gap-1',
  rowTag: 'text-[12px] font-bold tracking-[0.1em] text-acc uppercase',
  rowTitle: 'text-[clamp(19px,0.6vw+15px,24px)] leading-tight',
  rowArrow: 'plate plate-sm grid size-9 flex-none place-items-center',
}
