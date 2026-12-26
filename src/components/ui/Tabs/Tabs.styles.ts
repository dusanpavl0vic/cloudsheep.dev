export const styles = {
  list: 'scrollbar-none -mx-(--page-gutter) flex gap-2.5 overflow-x-auto px-(--page-gutter) pt-1.5 pb-1',
  // Svi paneli dele istu ćeliju, pa promena taba ne menja visinu stranice.
  panels: 'mt-3.5 grid',
  panel: 'col-start-1 row-start-1 min-w-0',
  active: 'animate-swap',
  hidden: 'invisible',
}
