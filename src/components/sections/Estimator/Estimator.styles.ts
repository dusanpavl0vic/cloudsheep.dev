export const styles = {
  root: 'mt-block grid items-start gap-x-6 gap-y-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]',
  form: 'border border-line bg-card px-(--space-card)',
  question: 'border-b border-line py-6 last:border-b-0',
  legend: 'float-left mb-3.5 w-full font-semibold text-hd',
  options: 'clear-both flex flex-wrap gap-2.5',
  result: 'frame-outline p-card flex flex-col gap-4.5 bg-navy text-on-navy lg:sticky lg:top-[92px]',
  weeks: 'mt-3 font-display text-[clamp(38px,2vw+24px,56px)] leading-none font-bold text-white',
  phases: 'flex h-3 gap-[3px]',
  color: {
    discover: 'bg-[#ffb74d]',
    design: 'bg-[#b39ddb]',
    build: 'bg-[#4db6ac]',
    launch: 'bg-[#f48fb1]',
  },
  legendList: 'grid grid-cols-2 gap-x-4 gap-y-2 text-[14px]',
  legendItem: 'flex flex-wrap items-center gap-x-2',
  note: 'text-[13.5px] leading-normal',
}
