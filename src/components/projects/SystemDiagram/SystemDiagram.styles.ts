export const styles = {
  root: 'dot-grid min-w-0 bg-navy p-[clamp(18px,2.4vw,28px)] text-on-navy shadow-[-10px_10px_0_-1px_var(--color-navy-deep),-10px_10px_0_0_rgb(144_202_249/0.4)] [--dot-color:rgb(144_202_249/0.14)]',
  command:
    'mb-3.5 border-b border-on-navy-line pb-3.5 font-mono text-[12px] break-words text-white',
  nodes: 'flex flex-col gap-5.5',
  node: 'relative flex items-center gap-3.5 border border-on-navy-line bg-navy-up px-3.5 py-3',
  icon: 'grid size-10 flex-none place-items-center bg-white shadow-[3px_-3px_0_var(--color-blue)]',
  body: 'flex min-w-0 flex-1 flex-col leading-snug',
  name: 'font-semibold text-white',
  text: 'text-[13.5px] text-on-navy',
  number: 'font-mono text-[11.5px] text-sky',
  wire: 'absolute top-full left-[34px] mt-px h-5.5 w-px bg-sky/35',
  packet: 'animate-packet absolute top-0 -left-0.5 size-[5px] bg-blue',
  bus: 'mt-3.5 font-mono text-[12px] text-on-navy',
}
