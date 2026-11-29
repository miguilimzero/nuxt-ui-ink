/*
 * The theme's component overrides. A project that extends the layer can override any of it in its own app.config:
 * Nuxt merges the two, the project's values last.
 *
 * Surfaces have no border here: their edge is the half-pixel line in their shadow (`shadow-card`, `shadow-pop`).
 */

/** What holds content: a card and its relatives */
const surface = 'ring-0 shadow-card'

/** What floats over the page: menus, popovers, toasts */
const pop = 'bg-default ring-0 shadow-pop rounded-xl'

/** A menu row lights up at the full tint; half of it would not show */
const row = 'before:rounded-lg data-highlighted:not-data-disabled:before:bg-elevated'
const rowByState = 'data-highlighted:before:bg-elevated data-[state=open]:before:bg-elevated'

/** A field at rest and hovered */
const field = 'bg-default ring-0 shadow-card hover:shadow-card-hover disabled:shadow-card'
const fieldBase = 'rounded-[7px] transition-[box-shadow,background-color]'
const fieldSoft = 'bg-elevated hover:bg-accented focus:bg-accented has-focus:bg-accented'
const fieldSubtle = 'ring-stroke'

/** A focused field darkens its edge; it gets no ring and no halo */
const focus = { color: 'primary' as const, variant: 'outline' as const, class: 'outline-0 focus-visible:outline-0 focus-visible:shadow-focus' }
const focusWithin = { color: 'primary' as const, variant: 'outline' as const, class: 'outline-0 has-focus-visible:outline-0 has-focus-visible:shadow-focus' }

/** Controls are set in 13px, one step under Nuxt UI's 14px (phones keep 16px in fields, so they do not zoom) */
const small = 'text-[13px]/5'

/** A field's text and icons at the two middle sizes, and the room its icons take */
const fieldSizes = {
  md: { leadingIcon: 'size-4', trailingIcon: 'size-4' },
  lg: { leadingIcon: 'size-4', trailingIcon: 'size-4' }
}
const fieldText = [
  { fixed: false, size: 'md' as const, class: 'md:text-[13px]/5' },
  { fixed: false, size: 'lg' as const, class: 'md:text-[13px]/5' }
]
const fieldIcons = [
  { leading: true, size: 'md' as const, class: 'ps-8' },
  { trailing: true, size: 'md' as const, class: 'pe-8' },
  { leading: true, size: 'lg' as const, class: 'ps-9' },
  { trailing: true, size: 'lg' as const, class: 'pe-9' }
]

/** A field that opens a menu: its rows follow */
const pickerSizes = {
  md: { ...fieldSizes.md, item: small, itemLeadingIcon: 'size-4 my-0.5', itemTrailingIcon: 'size-4 my-0.5' },
  // The field's text is 13px at this size too, so its rows are
  lg: { ...fieldSizes.lg, item: small, itemLeadingIcon: 'size-4 my-0.5', itemTrailingIcon: 'size-4 my-0.5' }
}

/** A menu row at the default size */
// A 16px icon beside a 20px line sits in its middle
const rowSizes = { md: { label: 'text-xs', item: small, itemLeadingIcon: 'size-4 my-0.5', itemTrailingIcon: 'size-4 my-0.5' } }

/** The heading over a group of rows: small and quiet, in every menu and list */
const groupLabel = 'font-medium text-muted'

/** Rows of a list that is not a menu, at the sizes whose text Nuxt UI sets in 14px */
const listSizes = {
  md: { item: small, itemLeadingIcon: 'size-4 my-0.5', itemTrailingIcon: 'size-4 my-0.5' },
  lg: { item: small, itemLeadingIcon: 'size-4 my-0.5', itemTrailingIcon: 'size-4 my-0.5' }
}

/** The ring around what the keyboard is on */
const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'
const everyColor = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const

/** A tag inside a field */
const tag = 'rounded-sm ring-0 bg-accented'

/** A chosen option shown as a card or a table row: a quiet tint and a firmer edge */
const chosen = 'has-data-[state=checked]:bg-muted has-data-[state=checked]:border-edge'

/** What dims the page behind a dialog */
const scrim = 'bg-(--ink-scrim)'

/** The four ways a block can be drawn, for the components that share them */
const blocks = {
  outline: { root: surface },
  soft: { root: 'bg-elevated' },
  subtle: { root: 'bg-elevated ring-stroke' }
}

/** Thin lines inside a menu */
const line = 'bg-(--ink-stroke)'

export default defineAppConfig({
  ui: {
    colors: {
      primary: 'neutral',
      secondary: 'azure',
      info: 'azure',
      success: 'emerald',
      warning: 'amber',
      error: 'rose',
      neutral: 'neutral'
    },

    // The theme's own shadows and radii replace Nuxt UI's when both are on an element
    tv: {
      twMergeConfig: {
        extend: {
          classGroups: {
            shadow: [{ shadow: ['card', 'card-hover', 'focus', 'lift', 'pop', 'dialog', 'knob'] }],
            rounded: [{ rounded: ['card', 'dialog'] }]
          }
        }
      }
    },

    // Solar for every icon the library renders on its own: the filled style for things, the line style for
    // arrows, chevrons and the search glass, whose filled versions are solid shapes
    icons: {
      arrowDown: 'i-solar-arrow-down-linear',
      arrowLeft: 'i-solar-arrow-left-linear',
      arrowRight: 'i-solar-arrow-right-linear',
      arrowUp: 'i-solar-arrow-up-linear',
      caution: 'i-solar-danger-circle-bold',
      check: 'i-solar-check-bold',
      chevronDoubleLeft: 'i-solar-double-alt-arrow-left-linear',
      chevronDoubleRight: 'i-solar-double-alt-arrow-right-linear',
      chevronDown: 'i-solar-alt-arrow-down-linear',
      chevronLeft: 'i-solar-alt-arrow-left-linear',
      chevronRight: 'i-solar-alt-arrow-right-linear',
      chevronUp: 'i-solar-alt-arrow-up-linear',
      close: 'i-solar-close-bold',
      copy: 'i-solar-copy-bold',
      copyCheck: 'i-solar-copy-check-bold',
      dark: 'i-solar-moon-bold',
      drag: 'i-solar-reorder-linear',
      edit: 'i-solar-pen-new-square-bold',
      ellipsis: 'i-solar-menu-dots-bold',
      error: 'i-solar-close-circle-bold',
      external: 'i-solar-arrow-right-up-linear',
      eye: 'i-solar-eye-bold',
      eyeOff: 'i-solar-eye-closed-bold',
      file: 'i-solar-file-bold',
      folder: 'i-solar-folder-bold',
      folderOpen: 'i-solar-folder-open-bold',
      hash: 'i-solar-hashtag-bold',
      info: 'i-solar-info-circle-bold',
      light: 'i-solar-sun-2-bold',
      loading: 'i-solar-loader-bold',
      menu: 'i-solar-hamburger-menu-linear',
      minus: 'i-solar-minus-bold',
      panelClose: 'i-solar-panel-left-close-bold',
      panelOpen: 'i-solar-panel-left-open-bold',
      plus: 'i-solar-add-bold',
      reload: 'i-solar-restart-bold',
      search: 'i-solar-magnifier-linear',
      star: 'i-solar-star-bold',
      stop: 'i-solar-stop-bold',
      success: 'i-solar-check-circle-bold',
      system: 'i-solar-monitor-bold',
      tip: 'i-solar-lightbulb-bold',
      trash: 'i-solar-trash-bin-trash-bold',
      upload: 'i-solar-upload-bold',
      warning: 'i-solar-danger-triangle-bold'
    },

    /* ── Elements ─────────────────────────────────────────────────────────────────────────────────────────── */

    // Four pixels shorter than Nuxt UI's at every size: 20, 24, 28, 32 and 36 high
    button: {
      slots: {
        base: 'font-medium transition-[background-color,color,box-shadow,scale] active:scale-[0.98]'
      },
      variants: {
        size: {
          xs: { base: 'px-1.5 py-0.5 text-xs gap-1', leadingIcon: 'size-3.5', trailingIcon: 'size-3.5' },
          sm: { base: 'px-2 py-1 text-xs gap-1', leadingIcon: 'size-3.5', trailingIcon: 'size-3.5' },
          md: { base: `px-2.5 py-1 ${small} gap-1.5`, leadingIcon: 'size-4', trailingIcon: 'size-4' },
          lg: { base: `px-3 py-1.5 ${small} gap-1.5`, leadingIcon: 'size-4', trailingIcon: 'size-4' },
          xl: { base: 'px-3.5 py-2 text-sm gap-2', leadingIcon: 'size-5', trailingIcon: 'size-5' }
        }
      },
      compoundVariants: [
        // A gradient with a beveled edge
        { color: 'primary', variant: 'solid', class: 'btn-ink' },
        // White, drawn by its shadow
        { color: 'neutral', variant: 'outline', class: 'bg-default text-highlighted ring-0 shadow-card hover:bg-default hover:shadow-card-hover active:bg-default focus-visible:ring-0' },
        { color: 'neutral', variant: 'soft', class: 'bg-elevated text-highlighted hover:bg-accented active:bg-accented' },
        { color: 'neutral', variant: 'subtle', class: 'bg-elevated text-highlighted ring-stroke hover:bg-accented' },
        // A muted label until hovered
        { color: 'neutral', variant: 'ghost', class: 'text-toned hover:text-highlighted hover:bg-elevated active:bg-elevated' },
        { color: [...everyColor], class: ring },
        // An icon alone makes a square of the same height
        { size: 'xs', square: true, class: 'p-[3px]' },
        { size: 'sm', square: true, class: 'p-[5px]' },
        // Joined to a field, a button takes the field's height
        { fieldGroup: ['horizontal', 'vertical'], size: 'xs', class: 'py-1' },
        { fieldGroup: ['horizontal', 'vertical'], size: 'sm', class: 'py-1.5' },
        { fieldGroup: ['horizontal', 'vertical'], size: 'md', class: 'py-1.5' },
        { fieldGroup: ['horizontal', 'vertical'], size: 'lg', class: 'py-2' },
        { fieldGroup: ['horizontal', 'vertical'], size: 'xl', class: 'py-2.5' },
        { fieldGroup: ['horizontal', 'vertical'], size: 'md', square: true, class: 'p-2' }
      ]
    },

    badge: {
      slots: {
        base: 'rounded-sm font-medium'
      },
      variants: {
        size: {
          sm: { base: 'px-1 py-0.5 text-[10px]/3.5' },
          md: { base: 'px-1.5 py-0.5 text-xs' },
          lg: { base: 'px-2 py-0.5 text-[13px]/5' }
        }
      },
      compoundVariants: [
        { color: 'neutral', variant: 'outline', class: 'bg-default text-toned ring-0 shadow-card' },
        { color: 'neutral', variant: 'soft', class: 'bg-accented text-toned' },
        { color: 'neutral', variant: 'subtle', class: 'bg-elevated text-toned ring-stroke' }
      ]
    },

    kbd: {
      compoundVariants: [
        { color: 'neutral', variant: 'outline', class: 'bg-accented text-toned ring-0' },
        { color: 'neutral', variant: 'subtle', class: 'bg-elevated text-toned ring-stroke' }
      ]
    },

    card: {
      slots: {
        root: 'rounded-card',
        header: 'p-4 sm:px-5',
        body: 'p-4 sm:p-5',
        footer: 'p-4 sm:px-5'
      },
      variants: {
        variant: {
          outline: { root: `${surface} divide-stroke` },
          soft: { root: 'bg-elevated divide-stroke' },
          subtle: { root: 'bg-elevated ring-stroke divide-stroke' }
        }
      }
    },

    alert: {
      slots: {
        root: 'rounded-card',
        title: 'font-medium'
      },
      compoundVariants: [
        { color: 'neutral', variant: 'outline', class: { root: surface } },
        { color: 'neutral', variant: 'soft', class: { root: 'bg-elevated' } },
        { color: 'neutral', variant: 'subtle', class: { root: 'bg-elevated ring-stroke' } }
      ]
    },

    avatar: {
      slots: {
        root: 'bg-(--ink-solid)',
        fallback: 'text-toned'
      }
    },

    empty: {
      slots: {
        root: 'rounded-card'
      },
      variants: {
        variant: blocks
      }
    },

    skeleton: {
      base: 'bg-accented'
    },

    progress: {
      slots: {
        base: 'bg-accented'
      }
    },

    progressGroup: {
      slots: {
        base: 'bg-accented'
      }
    },

    carousel: {
      slots: {
        dot: 'size-2 bg-(--ink-track) data-[state=active]:bg-inverted'
      }
    },

    /* ── Forms ────────────────────────────────────────────────────────────────────────────────────────────── */

    input: {
      slots: {
        base: fieldBase
      },
      variants: {
        size: fieldSizes,
        variant: { outline: field, soft: fieldSoft, subtle: fieldSubtle }
      },
      compoundVariants: [focus, ...fieldText, ...fieldIcons]
    },

    textarea: {
      slots: {
        base: fieldBase
      },
      variants: {
        size: fieldSizes,
        variant: { outline: field, soft: fieldSoft, subtle: fieldSubtle }
      },
      compoundVariants: [focus, ...fieldText, ...fieldIcons]
    },

    inputNumber: {
      slots: {
        base: fieldBase
      },
      variants: {
        variant: { outline: field, soft: fieldSoft, subtle: fieldSubtle }
      },
      compoundVariants: [focus, ...fieldText]
    },

    pinInput: {
      slots: {
        base: fieldBase
      },
      variants: {
        variant: { outline: field, soft: fieldSoft, subtle: fieldSubtle }
      },
      compoundVariants: [focus]
    },

    inputTags: {
      slots: {
        base: fieldBase,
        item: tag
      },
      variants: {
        size: fieldSizes,
        variant: { outline: field, soft: fieldSoft, subtle: fieldSubtle }
      },
      compoundVariants: [focusWithin, ...fieldText, ...fieldIcons]
    },

    inputDate: {
      slots: {
        base: fieldBase
      },
      variants: {
        size: fieldSizes,
        variant: { outline: field, soft: fieldSoft, subtle: fieldSubtle }
      },
      compoundVariants: [focusWithin, ...fieldText, ...fieldIcons]
    },

    inputTime: {
      slots: {
        base: fieldBase
      },
      variants: {
        size: fieldSizes,
        variant: { outline: field, soft: fieldSoft, subtle: fieldSubtle }
      },
      compoundVariants: [focusWithin, ...fieldText, ...fieldIcons]
    },

    inputMenu: {
      slots: {
        base: fieldBase,
        content: pop,
        item: row,
        label: groupLabel,
        separator: line,
        tagsItem: tag
      },
      variants: {
        size: pickerSizes,
        variant: { outline: field, soft: fieldSoft, subtle: fieldSubtle }
      },
      compoundVariants: [focus, focusWithin, ...fieldText, ...fieldIcons]
    },

    select: {
      slots: {
        base: fieldBase,
        content: pop,
        item: row,
        label: groupLabel,
        separator: line
      },
      variants: {
        size: pickerSizes,
        variant: { outline: `${field} hover:bg-default`, soft: fieldSoft, subtle: fieldSubtle }
      },
      compoundVariants: [focus, ...fieldText, ...fieldIcons]
    },

    selectMenu: {
      slots: {
        base: fieldBase,
        content: pop,
        item: row,
        label: groupLabel,
        separator: line,
        input: 'border-stroke'
      },
      variants: {
        size: pickerSizes,
        variant: { outline: `${field} hover:bg-default`, soft: fieldSoft, subtle: fieldSubtle }
      },
      compoundVariants: [focus, ...fieldText, ...fieldIcons]
    },

    checkbox: {
      slots: {
        base: `rounded-[4.5px] bg-default ring-edge ${ring}`
      },
      variants: {
        size: {
          md: { wrapper: small },
          lg: { wrapper: small }
        },
        variant: {
          card: { root: 'rounded-card bg-default border-transparent shadow-card' }
        }
      },
      compoundVariants: [
        { color: 'primary', variant: 'card', class: { root: chosen } }
      ]
    },

    checkboxGroup: {
      variants: {
        variant: {
          table: { item: 'bg-default border-stroke' }
        }
      },
      compoundVariants: [
        { color: 'primary', variant: 'table', class: { item: chosen } }
      ]
    },

    radioGroup: {
      slots: {
        base: `bg-default ring-edge ${ring}`
      },
      variants: {
        size: {
          md: { legend: small, item: small },
          lg: { legend: small, item: small }
        },
        variant: {
          card: { item: 'rounded-card bg-default border-transparent shadow-card' },
          table: { item: 'bg-default border-stroke' }
        }
      },
      compoundVariants: [
        { color: 'primary', variant: ['card', 'table'], class: { item: chosen } }
      ]
    },

    // 32 by 20 at the default size
    switch: {
      slots: {
        base: `data-[state=unchecked]:bg-(--ink-track) ${ring}`,
        thumb: 'shadow-knob'
      },
      variants: {
        size: {
          md: {
            wrapper: small,
            base: 'w-8',
            thumb: 'group-active/switch:w-4.5 data-[state=checked]:translate-x-3 data-[state=checked]:group-active/switch:translate-x-2.5 data-[state=checked]:rtl:-translate-x-3 data-[state=checked]:rtl:group-active/switch:-translate-x-2.5'
          }
        }
      }
    },

    // The knob keeps Nuxt UI's ring in the slider's color: it covers the end of the filled track under it
    slider: {
      slots: {
        track: 'bg-(--ink-track)',
        thumb: 'shadow-knob'
      }
    },

    // The label and the lines around a field, in the field's text size
    formField: {
      variants: {
        size: {
          md: { root: small },
          lg: { root: small }
        }
      }
    },

    fileUpload: {
      slots: {
        base: 'rounded-card border-accented',
        file: 'rounded-lg'
      }
    },

    listbox: {
      slots: {
        root: `rounded-card bg-default ${surface}`,
        input: 'border-stroke',
        item: row,
        label: groupLabel,
        separator: line
      },
      variants: {
        size: listSizes
      }
    },

    colorPicker: {
      slots: {
        selectorThumb: 'shadow-knob',
        trackThumb: 'shadow-knob'
      }
    },

    /* ── Data ─────────────────────────────────────────────────────────────────────────────────────────────── */

    table: {
      slots: {
        th: 'text-xs font-medium text-muted uppercase tracking-wide',
        tbody: 'divide-stroke'
      }
    },

    // A chart's readout is a small popover, not one of the dark hints below
    chart: {
      slots: {
        tooltip: 'bg-raised text-default ring-0 shadow-pop rounded-lg gap-0.5 px-3 py-2'
      }
    },

    accordion: {
      slots: {
        item: 'border-stroke',
        trigger: 'text-highlighted'
      }
    },

    timeline: {
      slots: {
        separator: 'bg-accented'
      }
    },

    tree: {
      slots: {
        listWithChildren: 'border-stroke'
      },
      variants: {
        size: {
          md: { link: `px-2.5 py-1.5 ${small} gap-1.5`, linkLeadingIcon: 'size-4', linkTrailingIcon: 'size-4' },
          lg: { link: `px-3 py-2 ${small} gap-2`, linkLeadingIcon: 'size-4', linkTrailingIcon: 'size-4' }
        }
      },
      compoundVariants: [
        { selected: false, disabled: false, class: { link: 'hover:before:bg-elevated' } }
      ]
    },

    user: {
      slots: {
        name: 'font-medium text-highlighted'
      }
    },

    // The line between two panels, which Nuxt UI leaves invisible
    splitter: {
      slots: {
        handle: 'after:absolute after:bg-(--ink-stroke) after:transition-colors hover:after:bg-edge focus-visible:outline-focus'
      },
      variants: {
        orientation: {
          horizontal: { handle: 'after:inset-y-0 after:left-1/2 after:w-px' },
          vertical: { handle: 'after:inset-x-0 after:top-1/2 after:h-px' }
        }
      }
    },

    /* ── Navigation ───────────────────────────────────────────────────────────────────────────────────────── */

    // Pill tabs as a segmented control: a raised knob on a tinted track, 28px high at the default size
    tabs: {
      slots: {
        trigger: ring
      },
      variants: {
        size: {
          xs: { trigger: 'px-1.5 py-px text-xs gap-1', leadingIcon: 'size-3.5' },
          sm: { trigger: 'px-2 py-0.5 text-xs gap-1', leadingIcon: 'size-3.5' },
          md: { trigger: `px-2.5 py-0.5 ${small} gap-1.5`, leadingIcon: 'size-4' },
          lg: { trigger: `px-3 py-1 ${small} gap-1.5`, leadingIcon: 'size-4' },
          xl: { trigger: 'px-3 py-1.5 text-sm gap-2', leadingIcon: 'size-5' }
        }
      },
      compoundVariants: [
        {
          color: ['primary', 'neutral'],
          variant: 'pill',
          class: {
            list: 'bg-elevated p-0.5',
            indicator: 'bg-raised shadow-card',
            trigger: 'data-[state=active]:text-highlighted data-[state=inactive]:text-toned'
          }
        },
        { orientation: 'horizontal', variant: 'pill', class: { indicator: 'inset-y-0.5' } },
        { orientation: 'vertical', variant: 'pill', class: { indicator: 'inset-x-0.5' } }
      ]
    },

    navigationMenu: {
      slots: {
        viewport: 'ring-0 shadow-pop rounded-xl',
        separator: line,
        link: small,
        linkLeadingIcon: 'size-4',
        linkTrailingIcon: 'size-4',
        childLink: `${small} before:rounded-lg`,
        childLinkIcon: 'size-4 my-0.5'
      },
      variants: {
        active: {
          false: {
            childLink: 'hover:before:bg-elevated'
          }
        }
      },
      compoundVariants: [
        { disabled: false, active: false, variant: 'pill', class: { link: 'hover:before:bg-elevated' } },
        { disabled: false, variant: 'pill', highlight: false, active: false, orientation: 'horizontal', class: { link: 'data-[state=open]:before:bg-elevated' } }
      ]
    },

    // A page number is the same square as the arrow and the ellipsis beside it
    pagination: {
      slots: {
        label: 'min-w-4 leading-4'
      }
    },

    stepper: {
      slots: {
        separator: 'bg-accented'
      }
    },

    header: {
      slots: {
        root: 'bg-page/75 backdrop-blur-xl border-b border-stroke'
      }
    },

    footer: {
      slots: {
        root: 'border-t border-stroke'
      }
    },

    /* ── Overlays ─────────────────────────────────────────────────────────────────────────────────────────── */

    dropdownMenu: {
      slots: {
        content: pop,
        label: 'font-medium text-muted',
        item: 'before:rounded-lg',
        input: 'border-stroke',
        separator: line
      },
      variants: {
        size: rowSizes,
        active: {
          false: { item: rowByState }
        }
      }
    },

    contextMenu: {
      slots: {
        content: pop,
        label: 'font-medium text-muted',
        item: 'before:rounded-lg',
        separator: line
      },
      variants: {
        size: rowSizes,
        active: {
          false: { item: rowByState }
        }
      }
    },

    popover: {
      slots: {
        content: pop
      }
    },

    // The one dark surface: a hint reads as a label, not as a panel
    tooltip: {
      slots: {
        content: 'bg-inverted/92 text-inverted ring-0 shadow-[0_4px_12px_-4px_rgb(0_0_0/0.24)] rounded-md backdrop-blur-sm'
      }
    },

    modal: {
      slots: {
        content: 'divide-stroke',
        title: 'text-[15px] font-medium'
      },
      variants: {
        fullscreen: {
          false: { content: 'rounded-dialog ring-0 shadow-dialog' }
        },
        overlay: {
          true: { overlay: scrim }
        }
      }
    },

    slideover: {
      slots: {
        overlay: scrim,
        content: 'divide-stroke sm:ring-0 sm:shadow-dialog',
        title: 'font-medium'
      }
    },

    drawer: {
      slots: {
        overlay: scrim,
        content: 'ring-0 shadow-dialog',
        title: 'font-medium'
      }
    },

    toast: {
      slots: {
        root: 'ring-0 shadow-pop rounded-xl'
      }
    },

    commandPalette: {
      slots: {
        root: 'divide-stroke',
        item: row,
        label: groupLabel
      },
      variants: {
        size: {
          md: { ...listSizes.md, itemTrailingHighlightedIcon: 'size-4 my-0.5' },
          lg: { ...listSizes.lg, itemTrailingHighlightedIcon: 'size-4 my-0.5' }
        }
      }
    },

    /* ── Page building blocks ─────────────────────────────────────────────────────────────────────────────── */

    pageCard: {
      slots: {
        root: 'rounded-card'
      },
      variants: {
        variant: blocks
      }
    },

    pageCTA: {
      variants: {
        variant: blocks
      }
    },

    pageHeader: {
      slots: {
        root: 'border-stroke'
      }
    },

    blogPost: {
      slots: {
        root: 'rounded-card'
      },
      variants: {
        variant: blocks
      }
    },

    pricingPlan: {
      slots: {
        root: 'rounded-card'
      },
      variants: {
        variant: blocks
      }
    },

    pricingTable: {
      slots: {
        item: 'rounded-card bg-default border-transparent shadow-card',
        th: 'border-stroke',
        td: 'border-stroke'
      }
    },

    changelogVersion: {
      slots: {
        footer: 'border-stroke',
        dot: 'ring-0 shadow-card'
      }
    },

    /* ── Dashboard ────────────────────────────────────────────────────────────────────────────────────────── */

    dashboardNavbar: {
      slots: {
        root: 'border-stroke'
      }
    },

    dashboardToolbar: {
      slots: {
        root: 'border-stroke'
      }
    },

    dashboardPanel: {
      slots: {
        root: 'lg:not-last:border-stroke'
      }
    },

    sidebar: {
      slots: {
        inner: 'divide-stroke'
      },
      variants: {
        variant: {
          floating: { inner: 'rounded-xl ring-0 shadow-pop' }
        }
      }
    },

    /* ── Chat and editor ──────────────────────────────────────────────────────────────────────────────────── */

    chatPrompt: {
      slots: {
        root: 'rounded-xl'
      },
      variants: {
        variant: {
          outline: { root: `bg-default ${surface}` },
          soft: { root: 'bg-elevated' },
          subtle: { root: 'bg-elevated ring-stroke' }
        }
      }
    },

    chatAttachment: {
      variants: {
        variant: {
          card: { root: 'border-transparent shadow-card' }
        }
      }
    },

    chatTool: {
      variants: {
        variant: {
          card: { root: `rounded-lg ${surface}` }
        }
      }
    },

    chatPalette: {
      slots: {
        prompt: 'border-stroke'
      }
    },

    editorEmojiMenu: {
      slots: {
        content: pop,
        item: 'before:rounded-lg',
        separator: line
      }
    },

    editorMentionMenu: {
      slots: {
        content: pop,
        item: 'before:rounded-lg',
        separator: line
      }
    },

    editorSuggestionMenu: {
      slots: {
        content: pop,
        item: 'before:rounded-lg',
        separator: line
      }
    },

    editorToolbar: {
      slots: {
        separator: line
      }
    }
  }
})
