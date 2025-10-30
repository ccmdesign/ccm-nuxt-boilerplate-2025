import { resolve } from 'node:path'
import { mkdir, readdir, writeFile } from 'node:fs/promises'
import { parseComponentDocs } from '../src/utils/parseComponentDocs'

async function run() {
  const root = process.cwd()
  const dsDir = resolve(root, 'src/components/ds')
  const outDir = resolve(root, 'src/public/component-docs')

  await mkdir(outDir, { recursive: true })

  let entries
  try {
    entries = await readdir(dsDir, { withFileTypes: true })
  } catch (err) {
    console.error('[docs:components] Failed to read components dir:', err)
    return
  }

  const componentNames = entries
    .filter(entry => entry.isFile() && entry.name.endsWith('.vue'))
    .map(entry => entry.name.replace(/\.vue$/, ''))

  const indexItems: Array<{ name: string, displayName: string, description: string }> = []

  for (const name of componentNames) {
    try {
      const meta = await parseComponentDocs(name)

      // Write per-component JSON
      const filePath = resolve(outDir, `${name}.json`)
      await writeFile(filePath, JSON.stringify(meta, null, 2), 'utf8')

      indexItems.push({
        name,
        displayName: meta.displayName || name,
        description: meta.description || ''
      })
    } catch (err) {
      // Still produce an index entry, but skip per-component file
      console.warn(`[docs:components] Failed to parse ${name}:`, err)
      indexItems.push({ name, displayName: name, description: '' })
    }
  }

  // Sort and write index
  indexItems.sort((a, b) => (a.displayName || a.name).localeCompare(b.displayName || b.name))
  const indexPath = resolve(outDir, 'index.json')
  await writeFile(indexPath, JSON.stringify(indexItems, null, 2), 'utf8')

  console.log(`[docs:components] Generated ${indexItems.length} entries → ${outDir}`)
}

run().catch(err => {
  console.error('[docs:components] Unhandled error:', err)
  process.exit(1)
})


