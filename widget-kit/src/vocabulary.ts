// The shared words for Omi widgets. Code, stories, the generator and the tests
// all read from this file, so a word means the same thing everywhere.

export const SIZES = {
  chip: 'One short line, like a pill. Fits in a row with other chips.',
  row: 'One full-width line. The home screen row above the stats uses this.',
  tile: 'A small card, about 280 by 160. Fits in a grid of tiles.',
  panel: 'A tall card for lists or detail. Takes its own column.'
} as const

export const STATES = {
  loading: 'Waiting for data the first time. Shows a placeholder the same size as the real thing.',
  empty: 'Data loaded and there is nothing to show. Says so in one line.',
  ready: 'Normal view with data.',
  error: 'Data could not load. Says what failed and offers to retry.'
} as const

export const SLOTS = {
  'hub-home': 'The home screen, above the stat ribbon. Row or chip only.',
  'home-grid': 'The home screen grid of tiles.',
  sidebar: 'The narrow column next to chat.',
  bar: 'The floating bar. Chip only.'
} as const

export const TONES = {
  neutral: 'Default. White text on the dark ramp.',
  positive: 'Something went well or is on track. Green.',
  attention: 'Needs a look soon. Amber.',
  problem: 'Something is wrong or overdue. Red.'
} as const

export const PARTS = {
  WidgetFrame: 'The outer card. Sets size, padding and corner radius.',
  WidgetHeader: 'Title on the left, optional count or action on the right.',
  Stat: 'One big number with a short label under it.',
  ItemRow: 'One line in a list: icon, text, optional trailing chip.',
  Chip: 'A small rounded label. Takes a tone.',
  Meter: 'A thin progress bar from 0 to 100.',
  WidgetMessage: 'The text shown for the empty and error states.',
  Placeholder: 'Grey shapes shown while loading.'
} as const

export type WidgetSize = keyof typeof SIZES
export type WidgetState = keyof typeof STATES
export type WidgetSlot = keyof typeof SLOTS
export type Tone = keyof typeof TONES
export type PartName = keyof typeof PARTS

// Which sizes each slot accepts.
export const SLOT_SIZES: Record<WidgetSlot, WidgetSize[]> = {
  'hub-home': ['row', 'chip'],
  'home-grid': ['tile'],
  sidebar: ['tile', 'panel', 'row'],
  bar: ['chip']
}

export const VOCABULARY = { SIZES, STATES, SLOTS, TONES, PARTS }
