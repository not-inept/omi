// Screenshot every story and compare with the saved pictures, like Chromatic
// does, but on this machine. Run `npm run build-storybook` first.
//
//   npm run snapshots           compare against snapshots/baseline
//   npm run snapshots:update    save the current pictures as the new baseline
//
// Pictures that differ are written to snapshots/diff with the changed pixels in red.
import { createServer } from 'node:http'
import { readFile, mkdir, writeFile, readdir, rm, copyFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import { chromium } from 'playwright'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'

const root = resolve(import.meta.dirname, '..')
const staticDir = join(root, 'storybook-static')
const dirs = {
  baseline: join(root, 'snapshots/baseline'),
  current: join(root, 'snapshots/current'),
  diff: join(root, 'snapshots/diff')
}
const update = process.argv.includes('--update')

if (!existsSync(join(staticDir, 'index.json'))) {
  console.error('No Storybook build found. Run: npm run build-storybook')
  process.exit(1)
}

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' }
const server = createServer(async (req, res) => {
  const path = join(staticDir, decodeURIComponent(new URL(req.url, 'http://x').pathname))
  try {
    const body = await readFile(path.endsWith('/') ? join(path, 'index.html') : path)
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' })
    res.end(body)
  } catch {
    res.writeHead(404)
    res.end()
  }
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const base = `http://127.0.0.1:${server.address().port}`

const index = JSON.parse(await readFile(join(staticDir, 'index.json'), 'utf8'))
const stories = Object.values(index.entries).filter((e) => e.type === 'story')

for (const d of [dirs.current, dirs.diff]) await rm(d, { recursive: true, force: true })
await mkdir(dirs.current, { recursive: true })
await mkdir(dirs.baseline, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1000, height: 600 }, deviceScaleFactor: 1 })
const results = { same: [], changed: [], added: [] }

for (const story of stories) {
  await page.goto(`${base}/iframe.html?id=${story.id}&viewMode=story`, { waitUntil: 'networkidle' })
  await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}' })
  await page.evaluate(() => document.fonts.ready)
  const root = page.locator('#storybook-root')
  const png = await root.screenshot()
  const file = `${story.id}.png`
  await writeFile(join(dirs.current, file), png)

  const basePath = join(dirs.baseline, file)
  if (!existsSync(basePath)) {
    results.added.push(story.id)
    continue
  }
  const a = PNG.sync.read(await readFile(basePath))
  const b = PNG.sync.read(png)
  if (a.width !== b.width || a.height !== b.height) {
    results.changed.push(`${story.id} (size ${a.width}x${a.height} -> ${b.width}x${b.height})`)
    continue
  }
  const diff = new PNG({ width: a.width, height: a.height })
  const n = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.1 })
  if (n > 0) {
    await mkdir(dirs.diff, { recursive: true })
    await writeFile(join(dirs.diff, file), PNG.sync.write(diff))
    results.changed.push(`${story.id} (${n} pixels)`)
  } else {
    results.same.push(story.id)
  }
}
await browser.close()
server.close()

if (update) {
  await rm(dirs.baseline, { recursive: true, force: true })
  await mkdir(dirs.baseline, { recursive: true })
  for (const f of await readdir(dirs.current)) await copyFile(join(dirs.current, f), join(dirs.baseline, f))
  console.log(`Saved ${stories.length} pictures as the baseline.`)
  process.exit(0)
}

console.log(`${stories.length} stories: ${results.same.length} same, ${results.changed.length} changed, ${results.added.length} new`)
for (const c of results.changed) console.log(`  changed  ${c}`)
for (const a of results.added) console.log(`  new      ${a} (run snapshots:update to save it)`)
process.exit(results.changed.length > 0 ? 1 : 0)
