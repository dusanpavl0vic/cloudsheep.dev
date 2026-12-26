export const styles = {
  root: 'mt-block',
  board:
    'group/board relative grid grid-cols-6 gap-px border border-line bg-line md:grid-cols-8 lg:grid-cols-12',
  metronome:
    'pointer-events-none absolute size-px animate-[tick_2.4s_linear_infinite] group-hover/board:[animation-play-state:paused]',
  cell: 'relative grid aspect-square place-items-center transition-shadow duration-300',
  full: 'bg-card hover:z-10 hover:shadow-[5px_-5px_0_var(--color-sky),inset_0_0_0_1px_var(--color-pri)]',
  empty:
    'bg-bg [background-image:linear-gradient(var(--color-line-2),var(--color-line-2)),linear-gradient(var(--color-line-2),var(--color-line-2))] [background-position:center] [background-repeat:no-repeat] [background-size:9px_1px,1px_9px]',
  logo: 'relative z-10 grid place-items-center',
  readout:
    'flex min-h-14 flex-wrap items-center justify-between gap-x-5 gap-y-1 border border-t-0 border-line bg-card px-4 py-3 font-mono text-[13px]',
  readoutName: 'ml-2 font-medium text-hd',
}
