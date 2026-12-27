<script setup lang="ts">
import { computed } from 'vue'
import LabFrame from '../LabFrame.vue'
import BarList from './BarList.vue'
import { funnel } from '../../../../../labs/model'
import { money, short, pct, useSaved } from '../../money'
const m = useSaved('bm-funnel', { visitors: 3000, lead: 6, trial: 40, buy: 21, spend: 1800, value: 400 })
const fields = [
  { key: 'visitors', label: 'People who notice you per month', min: 0, max: 100000000, step: 100 },
  { key: 'lead', label: 'Show interest (sign up, enquire, walk in)', min: 0, max: 100, step: 0.5, unit: '%' },
  { key: 'trial', label: 'Of those, try it or get a quote', min: 0, max: 100, step: 1, unit: '%' },
  { key: 'buy', label: 'Of those, buy', min: 0, max: 100, step: 1, unit: '%' },
  { key: 'spend', label: 'Marketing and sales cost per month', min: 0, max: 10000000, step: 50, unit: 'money' },
  { key: 'value', label: 'What a customer is worth to you (lifetime contribution)', min: 0, max: 10000000, step: 10, unit: 'money' },
]
const steps = computed(() => funnel(m.visitors, [m.lead / 100, m.trial / 100, m.buy / 100]))
const cac = computed(() => (steps.value[3] > 0 ? m.spend / steps.value[3] : Infinity))
const rows = computed(() => ['Notice you', 'Show interest', 'Try or ask', 'Buy'].map((name, i) => ({ name, value: steps.value[i], note: i ? pct(steps.value[0] ? steps.value[i] / steps.value[0] : 0, 1) + ' of all' : '' })))
const fmt = (v: number) => v.toLocaleString('en-US', { maximumFractionDigits: v < 20 ? 1 : 0 })
const stats = computed(() => [
  { label: 'new customers per month', value: fmt(steps.value[3]) },
  { label: 'cost to win one customer', value: money(cac.value), tone: cac.value * 3 <= m.value ? ('good' as const) : ('bad' as const) },
  { label: 'value ÷ cost of a customer', value: Number.isFinite(cac.value) ? (cac.value > 0 ? (m.value / cac.value).toFixed(1) + '×' : '∞') : '0×' },
  { label: 'people who must notice you for one sale', value: steps.value[3] > 0 ? fmt(m.visitors / steps.value[3]) : '∞' },
])
</script>

<template>
  <LabFrame title="Funnel calculator" :fields="fields" :model="m" :stats="stats">
    <BarList title="People left at each step" :rows="rows" :format="fmt" />
  </LabFrame>
</template>
