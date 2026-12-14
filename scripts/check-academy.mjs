#!/usr/bin/env node
/**
 * R20: Further reading checklist for Academy lessons.
 * Checks each lesson (level dir, .md file, not README) has:
 *  - ## Further reading
 *  - ADR reference OR an explicit "No ADR..." justification line
 *  - src/ implementation reference
 *  - one external reference (http(s), not this repo on GitHub)
 */
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve('docs/academy')
const files = fs.readdirSync(root)
  .filter((d) => /^level-/.test(d))
  .flatMap((d) =>
    fs
      .readdirSync(path.join(root, d))
      .filter((f) => f.endsWith('.md') && f !== 'README.md')
      .map((f) => path.join(root, d, f)),
  )
  .sort()

let gaps = 0
for (const file of files) {
  const t = fs.readFileSync(file, 'utf8')
  const rel = path.relative(process.cwd(), file).split(path.sep).join('/')
  const m = t.match(/^## Further reading\s*\n([\s\S]*?)(?=^## )/m) || t.match(/^## Further reading\s*\n([\s\S]*)/m)
  if (!m) {
    console.log(`GAP\t${rel}\tmissing=section`)
    gaps++
    continue
  }
  const block = m[1]
  const hasAdr = /\bADR-\d+\b/.test(block) || /^- No ADR\b/mi.test(block)
  const hasSrc = /(\bsrc\/|github\.com\/fworks-tech\/agenthood\/blob\/[^\s)]*src\/)/.test(block)
  const hasExt = block
    .split('\n')
    .some((l) => /https?:\/\//.test(l) && !/github\.com\/fworks-tech\/agenthood\b/.test(l))
  const missing = [!hasAdr && 'adr', !hasSrc && 'src', !hasExt && 'external'].filter(Boolean)
  if (missing.length) {
    console.log(`GAP\t${rel}\tmissing=${missing.join(',')}`)
    gaps++
  }
}
if (gaps) {
  console.error(`\nAcademy further-reading: ${gaps} gap(s) in ${files.length} lessons`)
  process.exit(1)
}
console.log(`Academy further-reading: clean (${files.length} lessons)`)
