/** Every component the showcase has a page for, in the order the sidebar lists them */
export interface CatalogItem {
  slug: string
  name: string
  /** What the theme does to it, when that is worth a sentence */
  note?: string
}

export interface CatalogGroup {
  label: string
  items: CatalogItem[]
}

export const CATALOG: CatalogGroup[] = [
  {
    label: 'Elements',
    items: [
      { slug: 'button', name: 'Button', note: 'The primary button has a top-down gradient and a beveled edge. The neutral outline button is white and drawn by its shadow. Each size is 4px shorter than Nuxt UI\'s.' },
      { slug: 'badge', name: 'Badge', note: 'A small rounded rectangle, not a pill. Neutral badges are a quiet tint.' },
      { slug: 'avatar', name: 'Avatar' },
      { slug: 'chip', name: 'Chip' },
      { slug: 'kbd', name: 'Kbd', note: 'A tint with no border.' },
      { slug: 'card', name: 'Card', note: 'No border: a half-pixel line and a small shadow. 10px corners and 16px of padding.' },
      { slug: 'alert', name: 'Alert' },
      { slug: 'empty', name: 'Empty' },
      { slug: 'progress', name: 'Progress' },
      { slug: 'skeleton', name: 'Skeleton' },
      { slug: 'separator', name: 'Separator' },
      { slug: 'carousel', name: 'Carousel' },
      { slug: 'collapsible', name: 'Collapsible' },
      { slug: 'marquee', name: 'Marquee' },
      { slug: 'link', name: 'Link' },
      { slug: 'user', name: 'User' }
    ]
  },
  {
    label: 'Forms',
    items: [
      { slug: 'input', name: 'Input', note: 'White, with a hairline edge that darkens on hover and on focus. No ring and no halo. 7px corners.' },
      { slug: 'textarea', name: 'Textarea' },
      { slug: 'input-number', name: 'InputNumber' },
      { slug: 'pin-input', name: 'PinInput' },
      { slug: 'input-tags', name: 'InputTags' },
      { slug: 'input-date', name: 'InputDate' },
      { slug: 'input-time', name: 'InputTime' },
      { slug: 'select', name: 'Select' },
      { slug: 'select-menu', name: 'SelectMenu' },
      { slug: 'input-menu', name: 'InputMenu' },
      { slug: 'checkbox', name: 'Checkbox', note: 'A firmer edge than a field, and 4.5px corners. A chosen card gets a light tint, not a block of ink.' },
      { slug: 'radio-group', name: 'RadioGroup' },
      { slug: 'switch', name: 'Switch', note: '32 by 20 at the default size.' },
      { slug: 'toggle', name: 'Toggle' },
      { slug: 'slider', name: 'Slider' },
      { slug: 'input-rating', name: 'InputRating' },
      { slug: 'color-picker', name: 'ColorPicker' },
      { slug: 'calendar', name: 'Calendar' },
      { slug: 'file-upload', name: 'FileUpload' },
      { slug: 'listbox', name: 'Listbox' },
      { slug: 'form-field', name: 'FormField' },
      { slug: 'auth-form', name: 'AuthForm' }
    ]
  },
  {
    label: 'Data',
    items: [
      { slug: 'table', name: 'Table' },
      { slug: 'accordion', name: 'Accordion' },
      { slug: 'timeline', name: 'Timeline' },
      { slug: 'tree', name: 'Tree' },
      { slug: 'stepper', name: 'Stepper' },
      { slug: 'chart', name: 'Chart', note: 'The first line is ink, then hues ordered so neighbors stay apart for color-blind readers.' },
      { slug: 'scroll-area', name: 'ScrollArea' },
      { slug: 'splitter', name: 'Splitter', note: 'The line between panels is drawn; Nuxt UI leaves it invisible.' }
    ]
  },
  {
    label: 'Navigation',
    items: [
      { slug: 'tabs', name: 'Tabs', note: 'Pill tabs are a segmented control: a raised knob on a tinted track, 28px high.' },
      { slug: 'breadcrumb', name: 'Breadcrumb' },
      { slug: 'pagination', name: 'Pagination' },
      { slug: 'navigation-menu', name: 'NavigationMenu' },
      { slug: 'command-palette', name: 'CommandPalette' },
      { slug: 'header', name: 'Header', note: 'A translucent bar over the page, with a hairline under it.' },
      { slug: 'footer', name: 'Footer' },
      { slug: 'banner', name: 'Banner' }
    ]
  },
  {
    label: 'Overlays',
    items: [
      { slug: 'modal', name: 'Modal', note: '14px corners, a deep shadow, and a page dimmed at 16% with no blur.' },
      { slug: 'slideover', name: 'Slideover' },
      { slug: 'drawer', name: 'Drawer' },
      { slug: 'dropdown-menu', name: 'DropdownMenu', note: '12px corners with 8px rows. A hovered row gets the full tint.' },
      { slug: 'context-menu', name: 'ContextMenu' },
      { slug: 'popover', name: 'Popover' },
      { slug: 'tooltip', name: 'Tooltip', note: 'The one dark surface.' },
      { slug: 'toast', name: 'Toast' }
    ]
  },
  {
    label: 'Page blocks',
    items: [
      { slug: 'page-hero', name: 'PageHero' },
      { slug: 'page-header', name: 'PageHeader' },
      { slug: 'page-section', name: 'PageSection' },
      { slug: 'page-card', name: 'PageCard' },
      { slug: 'page-feature', name: 'PageFeature' },
      { slug: 'page-cta', name: 'PageCTA' },
      { slug: 'page-links', name: 'PageLinks' },
      { slug: 'page-list', name: 'PageList' },
      { slug: 'page-logos', name: 'PageLogos' },
      { slug: 'pricing-plan', name: 'PricingPlan' },
      { slug: 'pricing-table', name: 'PricingTable' },
      { slug: 'changelog-version', name: 'ChangelogVersion' },
      { slug: 'blog-post', name: 'BlogPost' },
      { slug: 'error', name: 'Error' }
    ]
  },
  {
    label: 'Chat',
    items: [
      { slug: 'chat-messages', name: 'ChatMessages' },
      { slug: 'chat-message', name: 'ChatMessage' },
      { slug: 'chat-prompt', name: 'ChatPrompt' },
      { slug: 'chat-palette', name: 'ChatPalette' },
      { slug: 'chat-attachment', name: 'ChatAttachment' },
      { slug: 'chat-tool', name: 'ChatTool' },
      { slug: 'chat-reasoning', name: 'ChatReasoning' },
      { slug: 'chat-shimmer', name: 'ChatShimmer' }
    ]
  }
]

/**
 * Nuxt UI components that have no page and appear in no demo, each with the reason. A test holds this list, the
 * pages and the demos against Nuxt UI's own component list, so a new component cannot go unnoticed.
 */
export const NOT_SHOWN: Record<string, string> = {
  'main': 'A height wrapper with no look of its own',
  'page': 'A layout grid with no look of its own',
  'page-body': 'A spacing wrapper with no look of its own',
  'page-aside': 'A sticky wrapper with no look of its own',
  'form': 'Validation only; FormField shows what it renders',
  'toaster': 'Rendered by UApp; Toast shows it',
  'sidebar': 'A full-height layout that needs its own window',
  'dashboard-group': 'A full-window layout',
  'dashboard-navbar': 'A full-window layout',
  'dashboard-panel': 'A full-window layout',
  'dashboard-resize-handle': 'A full-window layout',
  'dashboard-search': 'A full-window layout',
  'dashboard-search-button': 'A full-window layout',
  'dashboard-sidebar': 'A full-window layout',
  'dashboard-sidebar-collapse': 'A full-window layout',
  'dashboard-sidebar-toggle': 'A full-window layout',
  'dashboard-toolbar': 'A full-window layout',
  'editor': 'Needs Tiptap, which the showcase does not install',
  'editor-drag-handle': 'Needs Tiptap, which the showcase does not install',
  'editor-emoji-menu': 'Needs Tiptap, which the showcase does not install',
  'editor-mention-menu': 'Needs Tiptap, which the showcase does not install',
  'editor-suggestion-menu': 'Needs Tiptap, which the showcase does not install',
  'editor-toolbar': 'Needs Tiptap, which the showcase does not install'
}

export const COMPONENTS = CATALOG.flatMap(group => group.items.map(item => ({ ...item, group: group.label })))

export const GUIDES = [
  { label: 'Install', to: '/docs' },
  { label: 'Customize', to: '/customize' },
  { label: 'Tokens', to: '/tokens' },
  { label: 'Icons', to: '/icons' }
]

/** The one headline and the one description, used wherever the project names itself */
export const TAGLINE = 'A monochrome theme for Nuxt UI'
export const DESCRIPTION = 'A Nuxt layer that changes how Nuxt UI\'s components look: colors, shadows, corners and sizes, in light and dark.'

export const REPO = 'https://github.com/miguilimzero/nuxt-ui-ink'
export const NPM = 'https://www.npmjs.com/package/nuxt-ui-ink'

export { version as VERSION } from '../../../package.json'
