export const styles = {
  root: 'header-elevate sticky top-0 z-50 bg-bg',
  progress: 'scroll-progress absolute inset-x-0 top-0 h-0.5 bg-blue',
  inner: 'page-container flex h-(--header-h) items-center gap-4',
  logo: 'flex min-h-11 flex-none items-center',
  actions: 'ml-auto flex items-center gap-3 lg:gap-4',
  language: 'hidden sm:block',
  cta: 'hidden md:block',
  menuCta: 'w-full',

  panel: 'page-container grid grid-cols-[minmax(0,1fr)_300px] gap-6 pt-6 pb-7',
  panelGrid: 'grid grid-cols-2 content-start gap-1',
  panelLink: 'flex h-full gap-3.5 p-3.5 text-hd transition-colors hover:bg-mute',
  panelText: 'flex min-w-0 flex-col gap-0.5',
  panelTitle: 'text-[15.5px] font-semibold',
  panelMeta: 'font-mono text-[12px] text-tx-3',
  panelHint: 'text-[14px] leading-snug text-tx-2',
  panelAll:
    'flex flex-col justify-between gap-4 bg-mute p-6 text-hd transition-colors hover:bg-line',
  panelAllTitle: 'font-display text-[24px] leading-tight font-bold',
  panelAllLink: 'flex items-center gap-1.5 text-[15px] font-semibold text-pri',
}
