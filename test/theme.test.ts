import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { beforeAll, describe, expect, it } from 'vitest'

/*
 * The overrides are plain strings keyed by Nuxt UI's component, slot and variant names: a typo, or a name a new
 * Nuxt UI version drops, would style nothing and say nothing. These tests hold every key against the themes Nuxt UI
 * generates for the playground (`nuxt prepare playground`, which `npm test` runs first).
 */

const root = fileURLToPath(new URL('..', import.meta.url))
const themes = `${root}playground/.nuxt/ui/`
const require = createRequire(import.meta.url)

interface Theme {
  slots?: Record<string, unknown>
  base?: unknown
  variants?: Record<string, Record<string, unknown>>
  compoundVariants?: Record<string, unknown>[]
}

const kebab = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').toLowerCase()

function readTheme(component: string): Theme | null {
  const file = `${themes}${kebab(component)}.ts`
  if (!existsSync(file)) {
    return null
  }
  const source = readFileSync(file, 'utf8').replace(/ as typeof [a-zA-Z]+\[number\]/g, '')
  return (0, eval)(`(${source.slice(source.indexOf('export default') + 15)})`) as Theme
}

let ui: Record<string, Theme & Record<string, unknown>>

beforeAll(async () => {
  Object.assign(globalThis, { defineAppConfig: (config: unknown) => config })
  ui = ((await import('../app/app.config')).default as { ui: typeof ui }).ui
})

const settings = ['colors', 'icons', 'tv']
const components = () => Object.keys(ui).filter(key => !settings.includes(key))

describe('component overrides', () => {
  it('finds the themes Nuxt UI generated', () => {
    expect(readdirSync(themes).length).toBeGreaterThan(100)
  })

  it('names components Nuxt UI has', () => {
    expect(components().filter(component => !readTheme(component))).toEqual([])
  })

  it('names slots the component has', () => {
    const unknown: string[] = []
    for (const component of components()) {
      const theme = readTheme(component)!
      const slots = Object.keys(theme.slots ?? {})
      for (const slot of Object.keys(ui[component]!.slots ?? {})) {
        if (!slots.includes(slot)) {
          unknown.push(`${component}.slots.${slot}`)
        }
      }
      if ('base' in ui[component]! && theme.slots) {
        unknown.push(`${component}.base (the component has slots)`)
      }
    }
    expect(unknown).toEqual([])
  })

  it('names variants, values and their slots as the component has them', () => {
    const unknown: string[] = []
    for (const component of components()) {
      const theme = readTheme(component)!
      const slots = Object.keys(theme.slots ?? {})
      for (const [variant, values] of Object.entries(ui[component]!.variants ?? {})) {
        for (const [value, classes] of Object.entries(values)) {
          if (!(value in (theme.variants?.[variant] ?? {}))) {
            unknown.push(`${component}.variants.${variant}.${value}`)
          }
          for (const slot of typeof classes === 'object' && classes ? Object.keys(classes) : []) {
            if (!slots.includes(slot)) {
              unknown.push(`${component}.variants.${variant}.${value}.${slot}`)
            }
          }
        }
      }
      for (const compound of ui[component]!.compoundVariants ?? []) {
        const { class: classes, ...conditions } = compound
        for (const [variant, wanted] of Object.entries(conditions)) {
          for (const value of [wanted].flat()) {
            // A variant that only says what `true` adds is still a switch: `false` is a condition it can be matched on
            const known = Object.keys(theme.variants?.[variant] ?? {})
            if (!known.includes(String(value)) && !(value === false && known.includes('true'))) {
              unknown.push(`${component}.compoundVariants ${variant}=${String(value)}`)
            }
          }
        }
        for (const slot of typeof classes === 'object' && classes ? Object.keys(classes) : []) {
          if (!slots.includes(slot)) {
            unknown.push(`${component}.compoundVariants class.${slot}`)
          }
        }
      }
    }
    expect(unknown).toEqual([])
  })
})

describe('icons', () => {
  it('replaces every icon Nuxt UI renders on its own, with icons the set has', () => {
    const { icons, aliases = {} } = require('@iconify-json/solar/icons.json') as { icons: Record<string, unknown>, aliases?: Record<string, unknown> }
    const names = Object.values(ui.icons as unknown as Record<string, string>)
    expect(names.filter(name => !(name.replace('i-solar-', '') in icons) && !(name.replace('i-solar-', '') in aliases))).toEqual([])

    const defaults = readFileSync(`${root}playground/.nuxt/app.config.mjs`, 'utf8')
    const lucide = [...defaults.matchAll(/"([a-zA-Z]+)": "i-lucide-/g)].map(match => match[1]!)
    expect(lucide.length).toBeGreaterThan(30)
    expect(lucide.filter(name => !(name in (ui.icons as object)))).toEqual([])
  })
})

describe('stylesheet', () => {
  const css = readFileSync(`${root}theme.css`, 'utf8')
  const block = (selector: string) => css.slice(css.indexOf(`\n${selector} {`)).split('\n}')[0]!

  it('defines every variable of its own it uses, in both modes', () => {
    const config = readFileSync(`${root}app/app.config.ts`, 'utf8')
    const used = new Set([...`${css}\n${config}`.matchAll(/--ink-[a-z0-9-]+/g)].map(match => match[0]))
    expect(used.size).toBeGreaterThan(10)
    for (const selector of [':root', '.dark']) {
      expect([...used].filter(name => !block(selector).includes(`${name}:`)), selector).toEqual([])
    }
  })

  it('gives dark mode every Nuxt UI token light mode sets', () => {
    const tokens = (text: string) => [...text.matchAll(/(--ui-[a-z0-9-]+):/g)].map(match => match[1]!).filter(name => name !== '--ui-radius')
    expect(tokens(block(':root')).filter(name => !tokens(block('.dark')).includes(name))).toEqual([])
  })

  it('defines the shadows, radii and colors of its own that the overrides use', () => {
    const config = readFileSync(`${root}app/app.config.ts`, 'utf8')
    const missing: string[] = []
    for (const [, name] of config.matchAll(/\bshadow-(card-hover|card|focus|lift|pop|dialog|knob)\b/g)) {
      if (!css.includes(`--shadow-${name}:`)) {
        missing.push(`shadow-${name}`)
      }
    }
    for (const [, name] of config.matchAll(/\brounded-(card|dialog)\b/g)) {
      if (!css.includes(`--radius-${name}:`)) {
        missing.push(`rounded-${name}`)
      }
    }
    for (const [, name] of config.matchAll(/\b(?:bg|ring|border|divide|outline)-(page|stage|raised|stroke|edge|focus)\b/g)) {
      if (!css.includes(`--color-${name}:`)) {
        missing.push(name!)
      }
    }
    expect(missing).toEqual([])

    // And the class merger is told about each, or Nuxt UI's own shadow or radius would stay beside it
    const known = config.slice(config.indexOf('classGroups'), config.indexOf('// Solar'))
    const used = [...config.matchAll(/\b(?:shadow|rounded)-(card-hover|card|focus|lift|pop|dialog|knob)\b/g)].map(match => match[1]!)
    expect([...new Set(used)].filter(name => !known.includes(`'${name}'`))).toEqual([])
  })
})
