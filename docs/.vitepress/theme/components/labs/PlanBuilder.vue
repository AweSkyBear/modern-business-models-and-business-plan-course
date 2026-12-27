<script setup lang="ts">
// Capstone: a complete short business plan with checked numbers, a worked example, and Markdown or print export.
import { computed } from 'vue'
import { money, useCurrency, useSaved } from '../../money'
import { download, mayReplace } from '../../files'
import { breakEven, subscription } from '../../../../../labs/model'
import { plan as tempo } from './tempo-plan'
import './form.css'
useCurrency()
const parts = [
  ['name', 'Name of the business', 1, 'What is it called?'],
  ['summary', '1. Summary', 4, 'Write this last: what, for whom, why now, the key numbers, and what you ask for.'],
  ['customer', '2. Customer & problem', 4, 'Who exactly? What do they do today, and what does it cost them?'],
  ['offer', '3. Offer', 4, 'What gets better for them? What is included, and what is not?'],
  ['model', '4. Business model', 3, 'Who pays, for what, how often? Why does this model fit?'],
  ['market', '5. Market & competition', 4, 'Counted from the bottom up, with sources. Alternatives, including doing nothing.'],
  ['evidence', '6. Evidence so far', 3, 'Interviews, tests, pre-orders, first sales. What did you learn that surprised you?'],
  ['sales', '7. Winning & keeping customers', 4, 'One or two channels, cost per customer, why people stay.'],
  ['operations', '8. Operations, people & legal', 4, 'Who does what? Suppliers, tools, legal form, contracts, rights, permits.'],
  ['money', '9. Money', 3, 'Explain the numbers below: assumptions, sources, lowest cash point, how it is funded.'],
  ['risks', '10. Risks', 4, 'The three most dangerous assumptions, with a test, a date and a stop rule.'],
  ['next', '11. First 90 days', 4, 'Dated steps, and the number that tells you it is working.'],
] as const
type Key = (typeof parts)[number][0]
const empty = Object.fromEntries(parts.map((p) => [p[0], ''])) as Record<Key, string>
const p = useSaved('bm-plan', { ...empty, price: 0, variable: 0, fixed: 0, added: 0, repeat: 0, cac: 0, setup: 0, cash: 0 })
const nums = [
  ['price', 'Price per sale (or per month)'], ['variable', 'Cost per sale (or per month)'], ['fixed', 'Fixed costs per month'], ['added', 'New customers per month'],
  ['repeat', 'Of last month’s customers, % who buy again this month'], ['cac', 'Cost to win one customer'], ['setup', 'One-off start-up costs'], ['cash', 'Money you have or ask for'],
] as const
const ready = computed(() => p.price > 0 && p.fixed + p.variable > 0)
const f = computed(() => subscription({ start: 0, added: p.added, churn: 1 - Math.min(100, Math.max(0, p.repeat)) / 100, price: p.price, variable: p.variable, fixed: p.fixed, cac: p.cac, months: 36 }))
const need = computed(() => p.setup - f.value.low)
const rows = computed<[string, string][]>(() => !ready.value ? [] : [
  ['Contribution per sale', money(p.price - p.variable)],
  ['Sales a month to cover fixed costs', String(breakEven(p.price, p.variable, p.fixed)).replace('Infinity', 'impossible')],
  ['Customers after 12 months', String(Math.round(f.value.customers[12]))],
  ['First month that covers all costs', f.value.breakEvenMonth ? `month ${f.value.breakEvenMonth}` : 'not within 36 months'],
  ['Money needed until the lowest point', money(need.value)],
  ['Safety left after the lowest point', money(p.cash - need.value)],
])
const problems = computed(() => {
  if (!ready.value) return ['Fill in the price and the costs to check the numbers.']
  const out: string[] = []
  if (p.price <= p.variable) out.push('Every sale loses money. No amount of growth repairs this.')
  if (!f.value.breakEvenMonth) out.push('The business does not cover its costs within three years.')
  if (p.cash < need.value) out.push(`The plan runs out of money. It is short by ${money(need.value - p.cash)}.`)
  else if (p.cash < need.value * 1.25) out.push('Less than 25% spare cash. One slow quarter could end it.')
  return out
})
const done = computed(() => parts.filter(([k]) => p[k].trim()).length)
const markdown = () => [
  `# Business plan: ${p.name || 'untitled'}`, '', `Date: ${new Date().toISOString().slice(0, 10)}`, '',
  ...parts.slice(1).flatMap(([k, t]) => [`## ${t}`, '', p[k].trim() || '_to be written_', '',
    ...(k === 'money' ? ['| Assumption | Value |', '| --- | --- |', ...nums.map(([n, l]) => `| ${l} | ${n === 'added' || n === 'repeat' ? p[n] + (n === 'repeat' ? '%' : '') : money(p[n])} |`), '', '| Result | Value |', '| --- | --- |', ...rows.value.map(([a, b]) => `| ${a} | ${b} |`), ''] : [])]),
].join('\n')
function example() { if (mayReplace(parts.map(([k]) => p[k]))) Object.assign(p, tempo) }
function clear() { if (mayReplace(parts.map(([k]) => p[k]))) Object.assign(p, empty, { price: 0, variable: 0, fixed: 0, added: 0, repeat: 0, cac: 0, setup: 0, cash: 0 }) }
</script>

<template>
  <section class="form-box">
    <header><span class="badge">🏁 PLAN</span><strong>Your business plan</strong><span class="count">{{ done }} / {{ parts.length }} sections</span></header>
    <div class="bar"><button type="button" @click="example">Load the finished Tempo plan</button><button type="button" @click="clear">Start with an empty plan</button></div>
    <template v-for="[k, t, r, ex] in parts" :key="k">
      <label class="q">{{ t }}<input v-if="r === 1" v-model="p[k]" type="text" :placeholder="ex" /><textarea v-else v-model="p[k]" :rows="r" :placeholder="ex" /></label>
      <div v-if="k === 'money'" class="nums">
        <label v-for="[n, l] in nums" :key="n">{{ l }}<input v-model.number="p[n]" type="number" min="0" step="any" /></label>
      </div>
      <table v-if="k === 'money' && rows.length"><tbody><tr v-for="[a, b] in rows" :key="a"><td>{{ a }}</td><td><b>{{ b }}</b></td></tr></tbody></table>
      <ul v-if="k === 'money'" class="warn" aria-live="polite"><li v-for="w in problems" :key="w">{{ w }}</li><li v-if="!problems.length">✔ The numbers hold together. Now attack the assumptions behind them.</li></ul>
    </template>
    <div class="bar"><button type="button" class="main" @click="download('business-plan.md', markdown())">Download my plan (.md)</button></div>
    <p class="fine">Saved only in this browser. Nothing is sent anywhere. For a one-time sale, set “buy again” to 0.</p>
  </section>
</template>

<style scoped>
.q { display: block; font-size: 14px; font-weight: 600; margin: 14px 0; }
.nums { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px 14px; align-items: end; font-size: 13px; color: var(--vp-c-text-2); }
table { display: table; width: 100%; margin: 14px 0; } .warn { padding: 10px 16px 10px 32px; border-radius: 10px; background: var(--vp-c-brand-soft); font-size: 14px; }
</style>
