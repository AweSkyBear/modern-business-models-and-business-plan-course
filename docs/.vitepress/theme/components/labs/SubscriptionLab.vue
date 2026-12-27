<script setup lang="ts">
import { computed } from 'vue'
import LabFrame from '../LabFrame.vue'
import LineChart from '../LineChart.vue'
import { breakEven, subscription, unitEconomics } from '../../../../../labs/model'
import { money, short, pct, useSaved } from '../../money'
const m = useSaved('bm-subscription', { price: 19, variable: 3, churn: 4, added: 15, cac: 120, fixed: 2400, start: 0 })
const fields = [
  { key: 'price', label: 'Price per month', min: 1, max: 5000, step: 1, unit: 'money' },
  { key: 'variable', label: 'Cost to serve one customer per month', min: 0, max: 5000, step: 1, unit: 'money' },
  { key: 'churn', label: 'Customers who cancel each month', min: 0.5, max: 30, step: 0.5, unit: '%' },
  { key: 'added', label: 'New customers per month', min: 0, max: 500, step: 1 },
  { key: 'cac', label: 'Cost to win one customer', min: 0, max: 5000, step: 10, unit: 'money' },
  { key: 'fixed', label: 'Fixed costs per month, your pay included', min: 0, max: 100000, step: 100, unit: 'money' },
  { key: 'start', label: 'Customers today', min: 0, max: 100000, step: 1 },
]
const input = computed(() => ({ price: m.price, variable: m.variable, churn: m.churn / 100, added: m.added, cac: m.cac, fixed: m.fixed, start: m.start }))
const u = computed(() => unitEconomics(input.value))
const s = computed(() => subscription({ ...input.value, months: 48 }))
const be = computed(() => breakEven(m.price, m.variable, m.fixed))
const n = (v: number) => (Number.isFinite(v) ? Math.round(v).toLocaleString('en-US') : '∞')
const stats = computed(() => [
  { label: 'most customers you will ever have at this pace (new ÷ churn)', value: n(s.value.ceiling), tone: s.value.ceiling > be.value ? ('good' as const) : ('bad' as const) },
  { label: 'lifetime value ÷ cost to win a customer', value: Number.isFinite(u.value.ratio) ? u.value.ratio.toFixed(1) + '×' : '∞', tone: u.value.ratio >= 3 ? ('good' as const) : ('bad' as const) },
  { label: 'months until a customer has paid back the cost of winning them', value: Number.isFinite(u.value.payback) ? u.value.payback.toFixed(1) : 'never' },
  { label: 'first month that covers all costs, marketing included', value: s.value.breakEvenMonth ? 'month ' + s.value.breakEvenMonth : 'not in 4 years', tone: s.value.breakEvenMonth ? ('good' as const) : ('bad' as const) },
  { label: 'cash you need before the business feeds itself (48-month view)', value: money(-s.value.low) },
])
</script>

<template>
  <LabFrame title="Subscription simulator" :fields="fields" :model="m" :stats="stats" note="Churn and new customers stay constant here. In real life both move, usually for the worse as you leave your first fans behind.">
    <LineChart title="Customers over four years" :series="[{ name: 'Customers', color: 1, values: s.customers }]" x-label="Month" :format="(v) => n(v)" />
    <LineChart title="Running total of cash, before any investment" :series="[{ name: 'Cash since launch', color: 2, values: s.cash }]" x-label="Month" :format="short" />
  </LabFrame>
</template>
