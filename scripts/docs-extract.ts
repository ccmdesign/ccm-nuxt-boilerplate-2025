import { promises as fs } from 'node:fs'
import { dirname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const projectRoot = resolve(__dirname, '..')
const srcDir = resolve(projectRoot, 'src')
const componentsDir = resolve(srcDir, 'components', 'ds')
const docsOutputDir = resolve(srcDir, 'pages', 'docs', 'demos', '_docs')

export function getDocsFragmentPath(componentPath: string): string {
  const baseName = basenameWithoutExtension(componentPath)
  const slug = camelToKebab(baseName)
  return resolve(docsOutputDir, `${slug}.html`)
}

type ExtractOptions = {
  files?: string[]
  all?: boolean
  quiet?: boolean
}

type CommentBlock = {
  comment: string
  title: string
}

export async function extractDocs(options: ExtractOptions) {
  const targets = new Set<string>()

  if (options.all) {
    const all = await listComponentFiles(componentsDir)
    all.forEach(file => targets.add(file))
  }

  for (const file of options.files ?? []) {
    const resolved = await resolveComponentIdentifier(file)
    if (resolved) targets.add(resolved)
  }

  if (targets.size === 0) {
    if (!options.quiet) {
      console.warn('[docs-extract] No component files to process')
    }
    return
  }

  await fs.mkdir(docsOutputDir, { recursive: true })

  for (const filePath of targets) {
    try {
      const source = await fs.readFile(filePath, 'utf8')
      const blocks = collectCommentBlocks(source)
      if (blocks.length === 0) {
        if (!options.quiet) {
          console.warn(`[docs-extract] No JSDoc blocks found in ${relativeToRoot(filePath)}`)
        }
        continue
      }

      const outFile = await writeFragment(filePath, blocks)
      if (!options.quiet) {
        console.log(`[docs-extract] Generated ${relativeToRoot(outFile)}`)
      }
    } catch (error) {
      console.error(`[docs-extract] Failed to process ${relativeToRoot(filePath)}:`)
      console.error(error)
    }
  }
}

function collectCommentBlocks(source: string): CommentBlock[] {
  const blocks: CommentBlock[] = []
  const regex = /\/\*\*[\s\S]*?\*\//g
  let match: RegExpExecArray | null

  while ((match = regex.exec(source))) {
    const comment = match[0]
    const context = extractContextLine(source, match.index + comment.length)
    const title = determineTitle(comment, context)
    blocks.push({ comment, title })
  }

  return blocks
}

function extractContextLine(source: string, index: number): string {
  const remainder = source.slice(index)
  const lines = remainder.split(/\r?\n/)
  for (const line of lines) {
    const trimmed = line.trim()
    if (trimmed.length === 0) continue
    if (trimmed.startsWith('*')) continue
    return trimmed
  }
  return ''
}

function determineTitle(comment: string, contextLine: string): string {
  const componentTag = comment.match(/@component\s+([^\s]+)/)
  if (componentTag) {
    return `Component: ${componentTag[1]}`
  }

  const events = Array.from(comment.matchAll(/@event\s+([^\s]+)/g)).map(match => match[1])
  if (events.length === 1) {
    return `Event: ${events[0]}`
  }
  if (events.length > 1) {
    return 'Events'
  }

  const slotMatch = comment.match(/@slot\s+([^\s]+)/)
  if (slotMatch) {
    return `Slot: ${slotMatch[1]}`
  }

  const propMatch = contextLine.match(/^['"]?([A-Za-z0-9_$-]+)['"]?\s*[:(=]/)
  if (propMatch) {
    return `Prop: ${propMatch[1]}`
  }

  if (comment.includes('@example')) {
    return 'Example'
  }

  return 'Documentation'
}

async function writeFragment(componentPath: string, blocks: CommentBlock[]): Promise<string> {
  const outputPath = getDocsFragmentPath(componentPath)

  const parts: string[] = []
  parts.push('<div class="stack" data-space="xs">')

  for (const block of blocks) {
    parts.push('  <article class="stack" data-space="2xs">')
    parts.push(`    <h3>${escapeHtml(block.title)}</h3>`)
    parts.push('    <pre class="doc-code"><code class="language-text">')
    parts.push(escapeHtml(block.comment))
    parts.push('    </code></pre>')
    parts.push('  </article>')
  }

  parts.push('</div>')
  parts.push('')

  await fs.writeFile(outputPath, parts.join('\n'), 'utf8')
  return outputPath
}

async function listComponentFiles(directory: string): Promise<string[]> {
  const entries = await fs.readdir(directory, { withFileTypes: true })
  const files: string[] = []

  for (const entry of entries) {
    const entryPath = resolve(directory, entry.name)
    if (entry.isDirectory()) {
      const nested = await listComponentFiles(entryPath)
      files.push(...nested)
    } else if (entry.isFile() && entry.name.endsWith('.vue')) {
      files.push(entryPath)
    }
  }

  return files
}

async function resolveComponentIdentifier(identifier: string): Promise<string | null> {
  const normalized = identifier.replace(/^['"]|['"]$/g, '')
  const candidatePaths = [
    resolve(projectRoot, normalized),
    resolve(srcDir, normalized),
    resolve(componentsDir, normalized)
  ]

  for (const candidate of candidatePaths) {
    if (await fileExists(candidate)) {
      return candidate
    }
  }

  const fileName = buildComponentFileName(normalized)
  if (fileName) {
    const direct = resolve(componentsDir, fileName)
    if (await fileExists(direct)) {
      return direct
    }
  }

  console.error(`[docs-extract] Unable to resolve component for "${identifier}"`)
  return null
}

async function fileExists(path: string): Promise<boolean> {
  try {
    const stat = await fs.stat(path)
    return stat.isFile()
  } catch {
    return false
  }
}

function buildComponentFileName(input: string): string | null {
  let name = input.replace(/\.vue$/i, '')
  if (name.includes(sep)) {
    return null
  }

  if (!name.startsWith('ccm')) {
    name = `ccm${name.charAt(0).toUpperCase()}${name.slice(1)}`
  }

  if (name.includes('-')) {
    const segments = name.split('-')
    name = segments.shift() ?? ''
    name += segments.map(segment => segment.charAt(0).toUpperCase() + segment.slice(1)).join('')
  }

  if (!name) return null
  return `${name}.vue`
}

function basenameWithoutExtension(filePath: string): string {
  const base = filePath.split(sep).pop() ?? filePath
  return base.replace(/\.vue$/i, '')
}

function camelToKebab(value: string): string {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase()
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function relativeToRoot(path: string): string {
  if (path.startsWith(projectRoot + sep)) {
    return path.slice(projectRoot.length + 1).split(sep).join('/')
  }
  return path.split(sep).join('/')
}

function parseArguments(argv: string[]): ExtractOptions {
  const options: ExtractOptions = { files: [] }
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg === '--all') {
      options.all = true
      continue
    }
    if (arg === '--changed') {
      const next = argv[i + 1]
      if (next) {
        options.files?.push(next)
        i += 1
      }
      continue
    }
    if (arg === '--quiet') {
      options.quiet = true
      continue
    }
    if (arg.startsWith('--')) {
      continue
    }
    options.files?.push(arg)
  }
  return options
}

async function main() {
  const options = parseArguments(process.argv.slice(2))
  if (!options.all && (options.files?.length ?? 0) === 0) {
    console.error('[docs-extract] Usage: docs-extract.ts [--all] [--changed <path>] [component ...]')
    process.exitCode = 1
    return
  }
  await extractDocs(options)
}

const isCli = (() => {
  try {
    return resolve(process.argv[1] ?? '') === __filename
  } catch {
    return false
  }
})()

if (isCli) {
  main().catch(error => {
    console.error('[docs-extract] Unexpected error')
    console.error(error)
    process.exitCode = 1
  })
}

