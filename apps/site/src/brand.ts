export const brand = {
  cream: '#f2efe6',
  ink: '#1d392f',
  coral: '#cc494e',
  blush: '#f27067',
  /** Footer band, darker than the cream page. */
  footer: '#d7d4c7',
  /** #1d392f at 50% opacity. */
  inkTint: 'rgba(29, 57, 47, 0.5)',
  /** #f27067 at 50% opacity. */
  blushTint: 'rgba(242, 112, 103, 0.5)',
  serif: 'Philosopher, serif',
  sans: '"Avenir Next", sans-serif',
  gotham: '"Gotham Book", sans-serif',
  gothamMedium: '"Gotham Medium", sans-serif',
  gothamBold: '"Gotham Bold", sans-serif',
  italic: 'Baskerville, serif',
} as const

/** Sizes are the draft’s 1920-wide page, in px. The page scales to the window. */
export const draft = {
  width: 1920,
  /**
   * Header band on the 1920-wide draft. The 72 ppi artwork is 1923 wide;
   * the empty cream above and below the logo is cropped, leaving 168px.
   */
  header: (1920 * 168) / 1923,
  homeHeader: 453,
  pageHeader: 289,
  blossom: 627,
  hero: 668,
  footer: 96,
  heroTitle: 122,
  homeTitle: 80,
  homeSubtitle: 47,
  section: 48,
  quote: 48,
  body: 21,
  contactBody: 24,
  nav: 19,
  footerType: 18,
  cardTitle: 122,
  cardWidth: 742,
  cardHeight: 668,
  cardGapX: 116,
  cardGapY: 102,
} as const

/** Opening picture height so the header band and the picture together fill one screen. */
export const openingHeight = 'calc(var(--begur-screen, 1080px) - var(--begur-header, 167.66px))'

export const navLinks = [
  { label: 'Our Story', lines: ['Our', 'Story'], to: '/our-story' },
  { label: 'The Land', lines: ['The', 'Land'], to: '/the-land' },
  { label: 'The People', lines: ['The', 'People'], to: '/the-people' },
  { label: 'Green Coffee', lines: ['Green', 'Coffee'], to: '/green-coffee' },
] as const

export const yieldLinks = [
  { label: 'Roasted Coffee', to: '/yields/roasted-coffee' },
  { label: 'Training', to: '/yields/training' },
  { label: 'Lab Services', to: '/yields/lab-services' },
] as const

export const trailingLinks = [
  { label: 'Sustainability & CSR', lines: ['Sustainability', '& CSR'], to: '/sustainability' },
  { label: 'Contact', lines: ['Contact'], to: '/contact' },
] as const
