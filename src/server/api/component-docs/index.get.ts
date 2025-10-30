import { resolve } from 'node:path'
import { readdir } from 'node:fs/promises'
import { parseComponentDocs } from '../../../utils/parseComponentDocs'

export default defineEventHandler(async () => {
  const dsDir = resolve(process.cwd(), 'src/components/ds')
  let entries = []

  try {
    entries = await readdir(dsDir, { withFileTypes: true })
  } catch {
    return []
  }

  const componentNames = entries
    .filter(entry => entry.isFile() && entry.name.endsWith('.vue'))
    .map(entry => entry.name.replace(/\.vue$/, ''))

  const items = await Promise.all(componentNames.map(async (name) => {
    try {
      const meta = await parseComponentDocs(name)
      return {
        name,
        displayName: meta.displayName || name,
        description: meta.description || ''
      }
    } catch {
      return { name, displayName: name, description: '' }
    }
  }))

  return items.sort((a, b) => (a.displayName || a.name).localeCompare(b.displayName || b.name))
})


