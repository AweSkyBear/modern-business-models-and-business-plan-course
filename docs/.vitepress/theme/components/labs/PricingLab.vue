<script setup lang="ts">
import { computed } from 'vue'
import LabFrame from '../LabFrame.vue'
import LineChart from '../LineChart.vue'
import { bestPrice, buyers } from '../../../../../labs/model'
import { money, short, pct, useSaved } from '../../money'
const m = useSaved('bm-pricing', { variable: 3, price: 19, answers: '9, 10, 12, 12, 15, 15, 15, 19, 19, 20, 20, 24, 25, 25, 29, 29, 30, 35, 39, 49' })
const fields = [
  { key: 'variable', label: 'Cost per sale', min: 0, max: 100000, step: 1, unit: 'money' },
  { key: 'price', label: 'The price you are thinking of', min: 0, max: 100000, step: 1, unit: 'money' },
]
const max = computed(() => m.answers.split(/[\s,;]+/).map(Number).filter((v) => Number.isFinite(v) && v > 0).slice(0, 500))
const best = computed(() => bestPrice(max.value, m.variable))
const top = computed(() => Math.max(m.variable + 1, ...max.value) * 1.1)
const xs = computed(() => Array.from({ length: 41 }, (_, i) => (i * top.value) / 40))
const profit = (p: number) => buyers(max.value, p) * (p - m.variable)
const share = (p: number) => (max.value.length ? pct(buyers(max.value, p) / max.value.length) : '–')
const stats = computed(() => [
  { label: 'most profitable price for these answers', value: max.value.length ? money(best.value.price) : '–', tone: 'good' as const },
  { label: 'would buy at that price', value: share(best.value.price) },
  { label: 'would buy at your price', value: share(m.price) },
  { label: 'of the possible profit, your price earns', value: best.value.profit > 0 ? pct(Math.max(0, profit(m.price)) / best.value.profit) : '–' },
])
</script>

<template>
  <LabFrame title="Find the price" :fields="fields" :model="m" :stats="stats" note="People overstate what they would pay when nothing is at stake. Treat the result as a first price to test with real buyers.">
    <label class="a">The most each person said they would pay, separated by commas
      <textarea v-model="m.answers" rows="2" spellcheck="false" />
    </label>
    <LineChart title="Profit from this group at every price" :series="[{ name: 'Profit', color: 1, values: xs.map(profit) }]" x-label="Price" :x-step="top / 40" :format="short" />
  </LabFrame>
</template>

<style scoped>
.a { display: block; font-size: 13px; color: var(--vp-c-text-2); margin-top: 14px; }
textarea { display: block; width: 100%; margin-top: 4px; padding: 8px 10px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); font-size: 14px; }
</style>
