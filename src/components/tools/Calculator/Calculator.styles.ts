export const styles = {
  root: 'grid items-start gap-x-6 gap-y-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]',
  inputs: 'p-card border border-line bg-card',
  head: 'flex flex-wrap items-center justify-between gap-3',
  heading: 'text-[22px]',
  reset: 'min-h-8 text-[14.5px] font-semibold text-pri underline-offset-4 hover:underline',
  fields: 'mt-5 grid gap-x-5 gap-y-5 sm:grid-cols-2',
  field: 'flex flex-col justify-end gap-2 text-[14.5px] font-semibold text-hd',
  controlWrap: 'relative block',
  control: 'field-control w-full pr-16 font-normal',
  unit: 'pointer-events-none absolute inset-y-0 right-3.5 flex items-center font-mono text-[13px] font-normal text-tx-3',
  results: 'frame-outline p-card bg-navy text-on-navy',
  resultsHeading: 'text-eyebrow font-sans text-sky',
  result:
    'flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-on-navy-line py-3 last:border-b-0 last:pb-0',
  resultMain: 'flex-col pt-4 pb-5',
  resultLabel: 'text-[14.5px]',
  value: 'font-mono text-[15px] font-medium break-all text-white',
  valueMain:
    'font-display text-[clamp(28px,2vw+18px,42px)] leading-tight font-bold break-words text-white',
  tone: { ok: 'text-ok-dark!', warn: 'text-[#ffcc80]!' },
  error: 'mt-4 text-[16px] leading-relaxed text-[#ffcc80]',
}
