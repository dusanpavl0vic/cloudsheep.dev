const STRIPES = 'bg-clip-text text-transparent'
export const styles = {
  root: 'group/wordmark page-container @container relative overflow-hidden pt-4 pb-7 select-none [--ink:1px] [--step:3px] [--x:50%] [--y:50%] md:[--ink:2px] md:[--step:8px]',
  text: 'font-display text-[clamp(36px,14cqw,163px)] leading-[0.95] font-bold tracking-[-0.022em] whitespace-nowrap',
  striped: `${STRIPES} bg-[repeating-linear-gradient(180deg,rgb(144_202_249/0.42)_0_var(--ink),transparent_var(--ink)_var(--step))]`,
  stripedAccent: `${STRIPES} bg-[repeating-linear-gradient(180deg,#2196f3_0_var(--ink),transparent_var(--ink)_var(--step))]`,
  spot: 'pointer-events-none absolute top-4 left-(--page-gutter) text-white opacity-0 transition-opacity duration-500 [mask-image:radial-gradient(circle_210px_at_calc(var(--x)-var(--page-gutter))_calc(var(--y)-16px),#000_25%,transparent_70%)] group-hover/wordmark:opacity-100',
}
