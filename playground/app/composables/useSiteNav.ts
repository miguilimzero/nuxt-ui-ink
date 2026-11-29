/** The sidebar's links: the guides, then every component by group */
export function useSiteNav() {
  return [
    [{ label: 'Docs', type: 'label' as const }, ...GUIDES],
    ...CATALOG.map(group => [
      { label: group.label, type: 'label' as const },
      ...group.items.map(item => ({ label: item.name, to: `/components/${item.slug}` }))
    ])
  ]
}
