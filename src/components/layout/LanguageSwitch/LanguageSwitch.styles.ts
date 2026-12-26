export const styles = {
  tone: {
    light: {
      root: 'flex border border-line p-[3px]',
      link: 'grid h-8 min-w-9 place-items-center px-2 font-mono text-[12px] font-medium',
      on: 'bg-sky text-hd',
      off: 'text-tx-2 hover:bg-mute',
    },
    dark: {
      root: 'flex gap-4',
      link: 'inline-flex min-h-6 items-center',
      on: 'text-white',
      off: 'text-on-navy-dim hover:text-white',
    },
  },
}
