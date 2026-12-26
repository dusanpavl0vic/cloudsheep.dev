export const styles = {
  grid: 'grid items-start gap-x-[clamp(24px,4vw,56px)] gap-y-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]',
  head: 'reveal flex flex-wrap items-end justify-between gap-4',
  toggle: 'min-h-8 text-[15px] font-semibold text-pri underline-offset-4 hover:underline',
  list: 'mt-6 border-t border-line',
  item: 'faq-item group/faq border-b border-line',
  question:
    'flex cursor-pointer list-none items-center gap-4 py-5 [&::-webkit-details-marker]:hidden',
  questionText: 'flex-1 font-sans text-[clamp(16px,0.3vw+15px,18px)] leading-snug font-semibold',
  plus: "relative size-4 flex-none transition-transform duration-300 before:absolute before:top-[7px] before:h-0.5 before:w-4 before:bg-pri before:content-[''] after:absolute after:left-[7px] after:h-4 after:w-0.5 after:bg-pri after:content-[''] group-open/faq:rotate-45",
  answer: 'max-w-[680px] pr-8 pb-5 text-[15.5px] leading-[1.65]',
  chat: 'reveal flex flex-col gap-3.5 border border-line bg-card p-5 lg:sticky lg:top-[92px]',
  chatHead: 'flex items-center gap-4 border-b border-line pb-3.5',
  avatar:
    'grid size-10 flex-none place-items-center bg-pri text-[14px] font-bold text-white shadow-[3px_-3px_0_var(--color-sky)]',
  chatName: 'text-[14px] leading-snug',
  bubbleIn: 'max-w-[85%] self-end bg-mute px-3.5 py-2.5 text-[15px] text-hd',
  bubbleOut:
    'mt-1 max-w-[90%] self-start bg-pri px-3.5 py-2.5 text-[15px] leading-normal text-white shadow-[5px_-5px_0_var(--color-sky)]',
  chatFoot:
    'mt-1 flex flex-wrap items-center justify-between gap-2.5 border-t border-line pt-3.5 text-[14.5px]',
}
