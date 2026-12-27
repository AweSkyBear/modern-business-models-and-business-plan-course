<script setup lang="ts">
import { computed } from 'vue'
import LabFrame from '../LabFrame.vue'
import { sensitivity } from '../../../../../labs/model'
import { money, short, pct, useSaved } from '../../money'
const m = useSaved('bm-risk', { price: 65, sales: 198, variable: 15, fixed: 6500, swing: 20 })
const fields = [
  { key: 'price', label: 'Average sale', min: 0, max: 1000000, step: 1, unit: 'money' },
  { key: 'sales', label: 'Sales per month', min: 0, max: 1000000, step: 1 },
  { key: 'variable', label: 'Cost per sale', min: 0, max: 1000000, step: 1, unit: 'money' },
  { key: 'fixed', label: 'Fixed costs per month', min: 0, max: 10000000, step: 100, unit: 'money' },
  { key: 'swing', label: 'How wrong could each number be?', min: 5, max: 60, step: 5, unit: '%' },
]
const profit = (v: Record<string, number>) => v.sales * (v.price - v.variable) - v.fixed
const base = computed(() => profit(m))
const rows = computed(() => sensitivity([
  { key: 'price', label: 'Price', value: m.price }, { key: 'sales', label: 'Sales', value: m.sales },
  { key: 'variable', label: 'Cost per sale', value: m.variable }, { key: 'fixed', label: 'Fixed costs', value: m.fixed },
], m.swing / 100, profit))
const reach = computed(() => Math.max(1e-9, ...rows.value.flatMap((r) => [Math.abs(r.less - base.value), Math.abs(r.more - base.value)])))
const bar = (v: number) => { const w = (Math.abs(v - base.value) / reach.value) * 50; return v < base.value ? { left: 50 - w + '%', width: w + '%' } : { left: '50%', width: w + '%' } }
const s = computed(() => m.swing / 100)
const worst = computed(() => profit({ price: m.price * (1 - s.value), sales: m.sales * (1 - s.value), variable: m.variable * (1 + s.value), fixed: m.fixed * (1 + s.value) }))
const stats = computed(() => [
  { label: 'result per month as planned', value: money(base.value), tone: base.value >= 0 ? ('good' as const) : ('bad' as const) },
  { label: 'your most dangerous assumption', value: rows.value[0].label },
  { label: 'if everything goes wrong at once', value: money(worst.value), tone: worst.value >= 0 ? ('good' as const) : ('bad' as const) },
])
</script>

<template>
  <LabFrame title="Which assumption can sink you?" :fields="fields" :model="m" :stats="stats" note="One number changes at a time while the others stay as planned. The widest bar deserves your next test.">
    <figure class="tor">
      <figcaption>Monthly result when one number is {{ m.swing }}% lower or higher</figcaption>
      <div class="legend"><span><i class="c1" />number is lower</span><span><i class="c2" />number is higher</span></div>
      <div v-for="r in rows" :key="r.label" class="row">
        <span class="n">{{ r.label }}</span>
        <span class="track"><i class="c1" :style="bar(r.less)" :title="r.label + ' lower: ' + money(r.less)" /><i class="c2" :style="bar(r.more)" :title="r.label + ' higher: ' + money(r.more)" /></span>
        <span class="v">{{ money(r.less) }} / {{ money(r.more) }}</span>
      </div>
      <p class="mid">Middle line: the planned result, {{ money(base) }}</p>
    </figure>
  </LabFrame>
</template>

<style scoped>
.tor { margin: 16px 0 0; } figcaption { font-weight: 600; font-size: 14px; }
.legend { display: flex; gap: 16px; font-size: 13px; color: var(--vp-c-text-2); margin: 4px 0 8px; }
.legend i { display: inline-block; width: 12px; height: 12px; border-radius: 3px; margin-right: 6px; vertical-align: -1px; }
.c1 { background: var(--series-1); } .c2 { background: var(--series-2); }
.row { display: grid; grid-template-columns: 100px 1fr 150px; gap: 10px; align-items: center; padding: 5px 0; font-size: 13.5px; }
.n { color: var(--vp-c-text-2); }
.track { position: relative; height: 18px; background: linear-gradient(var(--chart-axis), var(--chart-axis)) center / 1px 100% no-repeat; }
.track i { position: absolute; top: 1px; height: 16px; border-radius: 3px; border: 1px solid var(--vp-c-bg); }
.v { font-variant-numeric: tabular-nums; font-size: 13px; } .mid { font-size: 13px; color: var(--vp-c-text-2); margin: 6px 0 0 !important; }
@media (max-width: 520px) { .row { grid-template-columns: 74px 1fr; } .v { grid-column: 2; } }
</style>
