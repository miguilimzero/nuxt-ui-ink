# nuxt-ui-ink

A theme for [Nuxt UI](https://ui.nuxt.com) 4, as a Nuxt layer. Monochrome, with one blue accent, in light and dark.

Surfaces have no border: a card, a field or a menu is drawn by a half-pixel line and a small shadow. The primary
button is a dark chip. A focused field darkens its edge instead of growing a ring. Controls are a little smaller
than Nuxt UI's.

## Install

```sh
npm install nuxt-ui-ink
```

`nuxt.config.ts`

```ts
export default defineNuxtConfig({
  extends: ['nuxt-ui-ink'],
  css: ['~/assets/css/main.css']
})
```

`app/assets/css/main.css`

```css
@import "tailwindcss";
@import "@nuxt/ui";
@import "nuxt-ui-ink/theme.css";
```

The layer adds the Nuxt UI module, the component overrides, Solar icons for the icons Nuxt UI renders itself, and
the Inter font. Use the same set in your own components with `i-solar-…-bold`. The stylesheet has to be imported from yours so Tailwind compiles both together.

## Classes

| Class | Use |
| --- | --- |
| `bg-page` | The gray page behind cards. Already set on `body`. |
| `bg-stage` | A well inside a card, such as the area behind a picture. |
| `bg-raised` | A surface on a tinted track, such as the knob of a segmented control. |
| `ring-stroke`, `border-stroke`, `divide-stroke` | Lines between things. |
| `ring-edge`, `border-edge` | A firmer line, as on a checkbox. |
| `outline-focus` | The keyboard-focus ring. |
| `shadow-card`, `shadow-card-hover` | A surface at rest and hovered. |
| `shadow-focus` | A focused field. |
| `shadow-lift` | A hovered card that links somewhere. |
| `shadow-pop`, `shadow-dialog` | Menus and popovers; dialogs. |
| `rounded-card`, `rounded-dialog` | 10px and 14px, between Nuxt UI's steps. |
| `btn-ink` | A gradient button with a beveled edge: `<UButton class="btn-ink" />`. |
| `hero-glow`, `dot-grid` | Backdrops for a hero. |
| `scrollbar-none`, `scrollbar-thin` | Scrolling rows and panels. |

## Customizing

Colors, shadows and the radius are CSS variables. Set them after the import:

```css
:root {
  --ui-radius: 0.375rem;
  --ink-page: #fafafa;
}

.dark {
  --ink-page: #000;
}
```

`theme.css` lists all of them.

Component overrides are in the layer's `app/app.config.ts`. Your own `app.config.ts` is merged over it:

```ts
export default defineAppConfig({
  ui: {
    colors: { secondary: 'violet', info: 'violet' },
    card: { slots: { body: 'p-6' } }
  }
})
```

## Notes

- `bg-elevated` and `bg-accented` are translucent (black at 4% and 7% in light mode), so they show on the gray page
  and on white cards alike. Two of them stacked get darker, and they do not hide what is behind them. Use
  `bg-(--ink-solid)` where that matters.
- The half-pixel lines are sharp on high-density screens and can look softer on a 1x display.
- Sizes keep Nuxt UI's names but are smaller. Buttons are 20, 24, 28, 32 and 36px high (`xs` to `xl`), four less
  than Nuxt UI's, with 13px text at `md`. Fields keep their height (32px at `md`) and use 13px text on desktop; on
  phones they stay at 16px so the browser does not zoom. A button joined to a field in a `UFieldGroup` takes the
  field's height.
- Keyboard focus shows as a blue ring (`--ink-focus`).

## Development

```sh
pnpm install
pnpm dev        # playground on http://localhost:4310
pnpm test
pnpm typecheck
pnpm preview    # the production build, in the Workers runtime
pnpm deploy     # build and publish the showcase to Cloudflare Workers
```

The playground is also the showcase site: a landing page, the components in groups under `/components`, and a page
per overlay where it is already open (`/open/modal`, `/open/toast`, `/open/dropdown` and so on).

`pnpm test` checks every component, slot and variant name in the overrides against the themes Nuxt UI generates, so a
renamed slot in a new Nuxt UI version fails the test instead of silently styling nothing.

## License

MIT. The icons are [Solar](https://www.figma.com/community/file/1166831539721848736) by 480 Design, under CC BY 4.0,
which asks for attribution: credit them somewhere in a product that ships these icons.
