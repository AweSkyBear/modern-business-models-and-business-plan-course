// Checks that every lesson in docs/.vitepress/course.ts exists and has its building blocks,
// that component data parses, answers are in range and labels fit the walkthrough diagram.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { modules, reference } from '../docs/.vitepress/course.ts'

let problems = 0
let lessons = 0
let questions = 0
const warn = (msg) => {
  problems++
  console.log('✘ ' + msg)
}
const attr = (tag, name) => tag.match(new RegExp(`:${name}="([^"]*)"`))?.[1]
const parse = (file, src) => {
  try {
    return new Function(`return (${src})`)()
  } catch (e) {
    warn(`${file}: component data does not parse (${e.message})`)
    return []
  }
}

for (const m of modules) {
  const dir = join('docs', m.base)
  const listed = new Set(m.lessons.map((l) => `${l.slug}.md`))
  for (const f of existsSync(dir) ? readdirSync(dir) : []) if (f.endsWith('.md') && !listed.has(f)) warn(`${dir}${f} is not in course.ts`)
  let hasLab = !m.lab
  for (const { slug } of m.lessons) {
    const file = join(dir, `${slug}.md`)
    if (!existsSync(file)) {
      warn(`${file} missing`)
      continue
    }
    const t = readFileSync(file, 'utf8')
    if (m.lab && t.includes(`<${m.lab}`)) hasLab = true
    if (/^\d\d-/.test(slug)) {
      lessons++
      if (!t.includes('<SequencePlayer')) warn(`${file}: no <SequencePlayer> walkthrough`)
      if (!t.includes('<Quiz')) warn(`${file}: no <Quiz>`)
      if (!t.includes('## Key takeaways')) warn(`${file}: no "Key takeaways" section`)
      if (!t.includes('## 📝 Add to your plan')) warn(`${file}: no "Add to your plan" section`)
      const words = t.split(/\s+/).length
      if (words < 700) warn(`${file}: only ${words} words`)
    }
    for (const [tag] of t.matchAll(/<(SequencePlayer|Quiz)\b[\s\S]*?\/>/g)) {
      if (/\n\s*\n/.test(tag)) warn(`${file}: blank line inside a component`)
      if (tag.startsWith('<Quiz')) {
        for (const q of parse(file, attr(tag, 'questions'))) {
          questions++
          if (!q.options?.[q.answer] || !q.explain) warn(`${file}: broken question "${q.q}"`)
        }
        continue
      }
      const actors = parse(file, attr(tag, 'actors'))
      const steps = parse(file, attr(tag, 'steps'))
      const ids = new Set(actors.map((a) => a.id))
      for (const a of actors) if (a.label.length > 15) warn(`${file}: actor label too long "${a.label}"`)
      if (steps.length < 4) warn(`${file}: only ${steps.length} steps`)
      for (const s of steps) {
        if (!s.say) warn(`${file}: step without a caption`)
        if ((s.label ?? '').length > 34) warn(`${file}: step label too long "${s.label}"`)
        for (const id of [s.from, s.to, ...[s.over ?? []].flat()]) if (id && !ids.has(id)) warn(`${file}: unknown actor "${id}"`)
      }
    }
  }
  if (!hasLab) warn(`${dir}: lab <${m.lab}> is never used`)
}
for (const p of reference.pages) if (!existsSync(`docs${reference.base}${p.slug}.md`)) warn(`reference/${p.slug}.md missing`)
console.log(problems ? `\n${problems} problem(s)` : `✔ ${modules.length} modules, ${lessons} lessons, ${questions} quiz questions look complete`)
process.exit(problems ? 1 : 0)
