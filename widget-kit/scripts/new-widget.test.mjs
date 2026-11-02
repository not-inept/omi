import { describe, expect, it } from 'vitest'
import { mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { generate, plan } from './new-widget.mjs'

describe('new-widget', () => {
  it('names things from the title', () => {
    expect(plan('Battery level', { size: 'chip', slots: 'bar' })).toMatchObject({ id: 'battery-level', Pascal: 'BatteryLevel', camel: 'batteryLevel' })
  })

  it('picks a slot that fits when none is given', () => {
    expect(plan('A', { size: 'chip' }).slots).toEqual(['hub-home'])
    expect(plan('A', { size: 'tile' }).slots).toEqual(['home-grid'])
  })

  it('refuses words that are not in the vocabulary', () => {
    expect(() => plan('A', { size: 'huge' })).toThrow(/Unknown size/)
    expect(() => plan('A', { size: 'tile', slots: 'dock' })).toThrow(/Unknown slot/)
    expect(() => plan('A', { size: 'panel', slots: 'bar' })).toThrow(/does not take/)
  })

  it('writes the view, the stories and the index entry', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'wk-'))
    await mkdir(join(dir, 'src/widgets'), { recursive: true })
    await writeFile(join(dir, 'src/widgets/index.ts'), "// new-widget: imports\nexport const widgets = [\n  // new-widget: entries\n]\n")
    await generate('Battery level', { size: 'chip', slots: 'bar' }, dir)
    const index = await readFile(join(dir, 'src/widgets/index.ts'), 'utf8')
    expect(index).toContain("import { batteryLevel } from './battery-level/BatteryLevel'")
    expect(index).toContain('  batteryLevel,\n')
    const stories = await readFile(join(dir, 'src/widgets/battery-level/BatteryLevel.stories.tsx'), 'utf8')
    expect(stories).toContain("title: 'Widgets/Battery level'")
    await expect(generate('Battery level', { size: 'chip', slots: 'bar' }, dir)).rejects.toThrow(/already exists/)
  })
})
