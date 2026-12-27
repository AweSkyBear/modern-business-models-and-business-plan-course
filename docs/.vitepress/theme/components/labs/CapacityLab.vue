<script setup lang="ts">
import { computed } from 'vue'
import LabFrame from '../LabFrame.vue'
import LineChart from '../LineChart.vue'
import { capacity } from '../../../../../labs/model'
import { money, short, pct, useSaved } from '../../money'
const m = useSaved('bm-capacity', { units: 2, perDay: 6, days: 22, fill: 75, price: 65, variable: 15, fixed: 6500 })
const fields = [
  { key: 'units', label: 'People, chairs, rooms or machines', min: 1, max: 500, step: 1 },
  { key: 'perDay', label: 'Jobs or seatings each can do per day', min: 0.5, max: 50, step: 0.5 },
  { key: 'days', label: 'Open days per month', min: 1, max: 31, step: 1 },
  { key: 'fill', label: 'How full, on average', min: 0, max: 100, step: 1, unit: '%' },
  { key: 'price', label: 'Average sale', min: 1, max: 5000, step: 1, unit: 'money' },
  { key: 'variable', label: 'Cost per sale (parts, food, fees)', min: 0, max: 5000, step: 1, unit: 'money' },
  { key: 'fixed', label: 'Fixed costs per month (rent, wages, your pay)', min: 0, max: 500000, step: 100, unit: 'money' },
]
const c = computed(() => capacity({ ...m, fill: m.fill / 100 }))
const curve = computed(() => Array.from({ length: 21 }, (_, i) => capacity({ ...m, fill: i / 20 }).profit))
const stats = computed(() => [
  { label: 'most sales possible per month', value: Math.round(c.value.max).toLocaleString('en-US') },
  { label: 'how full you must be to break even', value: c.value.needFill > 1 ? 'more than 100%' : pct(c.value.needFill), tone: c.value.needFill <= m.fill / 100 ? ('good' as const) : ('bad' as const) },
  { label: 'result per month at your estimate', value: money(c.value.profit), tone: c.value.profit >= 0 ? ('good' as const) : ('bad' as const) },
  { label: 'the best month you could ever have', value: money(c.value.best) },
])
</script>

<template>
  <LabFrame title="How full is full?" :fields="fields" :model="m" :stats="stats">
    <LineChart title="Monthly result by how full you are" :series="[{ name: 'Result per month', color: 1, values: curve }]" x-label="Capacity used, %" :x-step="5" :format="short" />
  </LabFrame>
</template>
