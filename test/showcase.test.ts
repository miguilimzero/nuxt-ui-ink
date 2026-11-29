import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

/*
 * The showcase's pages are written by hand, so nothing adds one when Nuxt UI adds a component. This holds the
 * catalog, the demos and the "not shown" list against the components Nuxt UI generates themes for
 * (`nuxt prepare playground`): a component that is in none of the three fails the test until someone decides.
 */

const app = fileURLToPath(new URL('../playground/app/', import.meta.url))
const themes = fileURLToPath(new URL('../playground/.nuxt/ui/', import.meta.url))

const components = readdirSync(themes).filter(file => file.endsWith('.ts') && file !== 'index.ts').map(file => file.replace('.ts', ''))
const catalog = readFileSync(`${app}utils/catalog.ts`, 'utf8')
const pages = [...catalog.matchAll(/^ {6}\{ slug: '([a-z-]+)'/gm)].map(match => match[1]!)
const notShown = [...catalog.slice(catalog.indexOf('export const NOT_SHOWN'), catalog.indexOf('export const COMPONENTS')).matchAll(/^ {2}'([a-z-]+)':/gm)].map(match => match[1]!)
const demos = readdirSync(`${app}demos`).map(file => file.replace('.vue', ''))
const markup = demos.map(demo => readFileSync(`${app}demos/${demo}.vue`, 'utf8')).join('\n')

/** `checkbox-group` is written `<UCheckboxGroup` */
const tag = (component: string) => `<U${component.split('-').map(word => word[0]!.toUpperCase() + word.slice(1)).join('')}`
const shown = (component: string) => new RegExp(`${tag(component)}[\\s/>]`).test(markup)

describe('showcase', () => {
  it('finds Nuxt UI\'s components', () => {
    expect(components.length).toBeGreaterThan(100)
  })

  it('accounts for every Nuxt UI component: a page, a place in a demo, or a reason it is not shown', () => {
    expect(components.filter(component => !pages.includes(component) && !shown(component) && !notShown.includes(component))).toEqual([])
  })

  it('gives a reason only for components that exist and are really not shown', () => {
    expect(notShown.filter(component => !components.includes(component)), 'no longer a Nuxt UI component').toEqual([])
    expect(notShown.filter(component => pages.includes(component) || shown(component)), 'shown after all').toEqual([])
  })

  it('has a demo for every page, and a page for every demo', () => {
    expect(pages.filter(page => !existsSync(`${app}demos/${page}.vue`))).toEqual([])
    expect(demos.filter(demo => !pages.includes(demo))).toEqual([])
  })

  it('names pages after components Nuxt UI has', () => {
    expect(pages.filter(page => !components.includes(page))).toEqual([])
  })
})
