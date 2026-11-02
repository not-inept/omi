import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { widgets } from './widgets'
import { defineWidget } from './defineWidget'
import { PARTS, SIZES, SLOTS, SLOT_SIZES } from './vocabulary'
import * as kit from './kit'

const widgetsDir = join(import.meta.dirname, 'widgets')

describe('vocabulary', () => {
  it('every slot only takes known sizes', () => {
    for (const sizes of Object.values(SLOT_SIZES)) for (const s of sizes) expect(SIZES).toHaveProperty(s)
  })

  it('every part in the vocabulary is exported from the kit, and the other way round', () => {
    const exported = Object.keys(kit).filter((k) => k !== 'cn')
    expect(exported.sort()).toEqual(Object.keys(PARTS).sort())
  })
})

describe('widgets', () => {
  it('have unique ids', () => {
    const ids = widgets.map((w) => w.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('use known sizes and slots that fit', () => {
    for (const w of widgets) {
      expect(SIZES).toHaveProperty(w.size)
      for (const slot of w.slots) {
        expect(SLOTS).toHaveProperty(slot)
        expect(SLOT_SIZES[slot]).toContain(w.size)
      }
    }
  })

  it('have no TODO summary left from the generator', () => {
    for (const w of widgets) expect(w.summary, w.id).not.toMatch(/^TODO/)
  })

  it('each folder is in the list and has a story for every state', () => {
    const folders = readdirSync(widgetsDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
    expect(folders.sort()).toEqual(widgets.map((w) => w.id).sort())
    for (const folder of folders) {
      const stories = readdirSync(join(widgetsDir, folder)).find((f) => f.endsWith('.stories.tsx'))
      expect(stories, folder).toBeDefined()
      const src = readFileSync(join(widgetsDir, folder, stories!), 'utf8')
      for (const state of ['ready', 'loading', 'empty', 'error']) expect(src, `${folder} ${state}`).toContain(`'${state}')`)
    }
  })

  it('rejects a size that does not fit the slot', () => {
    expect(() =>
      defineWidget({ id: 'x', name: 'X', summary: 'x', size: 'panel', slots: ['bar'], View: () => null, sample: {} })
    ).toThrow(/does not take/)
  })
})
