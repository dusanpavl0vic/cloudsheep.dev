const BOX =
  'reveal frame-outline flex flex-wrap items-center justify-between gap-x-10 gap-y-7 bg-navy text-on-navy'
export const styles = {
  box: `${BOX} px-[clamp(22px,3.4vw,44px)] py-[clamp(24px,3vw,36px)]`,
  boxLarge: `${BOX} p-[clamp(28px,5vw,64px)]`,
  copy: 'flex max-w-[720px] flex-col gap-2',
  status: 'text-eyebrow inline-flex items-center gap-2 text-sky',
  text: 'font-display text-[clamp(20px,0.8vw+14px,26px)] leading-[1.3] font-bold text-balance text-white',
  title: 'text-h2 max-w-[860px] text-white',
  actions: 'flex flex-wrap gap-4',
}
