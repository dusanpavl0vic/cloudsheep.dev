export const styles = {
  root: 'mt-section bg-navy-deep text-on-navy',
  inner: 'page-container pt-[clamp(56px,6vw,80px)] pb-6',
  grid: 'grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))]',
  brand: 'flex flex-col items-start gap-3',
  logo: 'flex min-h-11 items-center',
  tagline: 'max-w-[340px] text-[15px]',
  email: 'inline-flex min-h-8 items-center font-semibold break-all text-sky hover:text-white',
  reply: 'text-[14px] text-on-navy-dim',
  column: 'flex flex-col gap-3',
  link: 'inline-flex min-h-8 items-center py-1 text-[15px] leading-snug text-on-navy hover:text-white hover:underline',
  bottom:
    'mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-on-navy-line pt-5 text-[14px]',
  social: 'flex items-center gap-4',
  socialLink: 'inline-flex min-h-8 items-center hover:text-white hover:underline',
  socialIcon: 'grid size-8 place-items-center [&_path]:stroke-current hover:text-white',
}
