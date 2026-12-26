export const styles = {
  root: 'hidden h-full nav:block',
  list: 'flex h-full items-center gap-0.5',
  item: 'flex h-full items-center',
  link: 'inline-flex h-10 items-center text-[14.5px] font-medium whitespace-nowrap text-hd hover:text-pri',
  linkPlain: 'px-2.5',
  linkWithPanel: 'pl-2.5',
  active: 'text-pri underline decoration-blue decoration-2 underline-offset-8',
  toggle: 'grid h-10 w-7 place-items-center text-hd',
  chevron: 'fill-none stroke-current transition-transform duration-200 [stroke-width:1.6]',
  chevronOpen: 'rotate-180',
  panel:
    'absolute inset-x-0 top-full border-y border-line bg-card shadow-[0_30px_60px_-40px_rgb(10_31_68/0.45)]',
  panelOpen: 'animate-swap',
  panelClosed: 'hidden',
}
