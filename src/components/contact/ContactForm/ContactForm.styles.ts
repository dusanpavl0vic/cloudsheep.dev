export const styles = {
  root: 'mt-block grid items-start gap-x-6 gap-y-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]',
  card: 'p-card min-w-0 border border-line bg-card',
  fields: 'flex flex-col gap-5',
  label: 'flex flex-col gap-2 text-[14.5px] font-semibold text-hd',
  error: 'min-h-6 text-[14.5px] font-semibold text-err',
  actions: 'flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6',
  hint: 'text-[13.5px] text-tx-3',
  direct: 'frame-outline p-card flex min-w-0 flex-col gap-1.5 bg-navy text-on-navy',
  directLink: 'inline-flex min-h-8 items-center font-semibold break-all text-sky hover:text-white',
  done: 'animate-swap flex flex-col items-start gap-5',
  doneTitle: 'text-h3',
  preview:
    'w-full border border-line bg-bg p-4 font-mono text-[13px] leading-relaxed break-words whitespace-pre-wrap text-hd',
  doneActions: 'flex flex-wrap items-center gap-4',
  restart: 'min-h-11 px-1 font-semibold text-pri underline-offset-4 hover:underline',
}
