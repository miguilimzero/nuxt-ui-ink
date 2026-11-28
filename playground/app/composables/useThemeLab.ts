/** What a visitor has changed in the showcase's theme, kept for the whole visit and applied to every page */
export const ACCENTS = ['azure', 'violet', 'emerald', 'orange', 'rose', 'teal'] as const
export const RADII = [0, 0.125, 0.25, 0.375, 0.5] as const
export const PAGES = { gray: null, white: '#ffffff', warm: '#f6f5f2' } as const

export type Accent = typeof ACCENTS[number]
export type PageTone = keyof typeof PAGES

export function useThemeLab() {
  const accent = useState<Accent>('lab-accent', () => 'azure')
  const radius = useState<number>('lab-radius', () => 0.25)
  const page = useState<PageTone>('lab-page', () => 'gray')

  const changed = computed(() => accent.value !== 'azure' || radius.value !== 0.25 || page.value !== 'gray')

  /** The stylesheet lines that make a project look like what the visitor sees */
  const css = computed(() => {
    const lines = [
      ...(radius.value !== 0.25 ? [`  --ui-radius: ${radius.value}rem;`] : []),
      ...(PAGES[page.value] ? [`  --ink-page: ${PAGES[page.value]};`] : [])
    ]
    return lines.length ? `:root {\n${lines.join('\n')}\n}` : ''
  })

  const config = computed(() => accent.value === 'azure'
    ? ''
    : `export default defineAppConfig({\n  ui: {\n    colors: { secondary: '${accent.value}', info: '${accent.value}' }\n  }\n})`)

  function reset() {
    accent.value = 'azure'
    radius.value = 0.25
    page.value = 'gray'
  }

  return { accent, radius, page, changed, css, config, reset }
}
