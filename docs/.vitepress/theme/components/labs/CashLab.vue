<script setup lang="ts">
import { computed } from 'vue'
import LabFrame from '../LabFrame.vue'
import LineChart from '../LineChart.vue'
import { cashForecast } from '../../../../../labs/model'
import { money, short, pct, useSaved } from '../../money'
const m = useSaved('bm-cash', { start: 25000, setup: 9000, fixed: 4200, price: 65, variable: 15, sales: 50, growth: 6, delay: 0 })
const fields = [
  { key: 'start', label: 'Money available at the start', min: 0, max: 10000000, step: 500, unit: 'money' },
  { key: 'setup', label: 'One-off start-up costs', min: 0, max: 10000000, step: 500, unit: 'money' },
  { key: 'fixed', label: 'Fixed costs per month, your pay included', min: 0, max: 1000000, step: 100, unit: 'money' },
  { key: 'price', label: 'Average sale', min: 0, max: 1000000, step: 1, unit: 'money' },
  { key: 'variable', label: 'Cost per sale', min: 0, max: 1000000, step: 1, unit: 'money' },
  { key: 'sales', label: 'Sales in month 1', min: 0, max: 100000, step: 1 },
  { key: 'growth', label: 'Growth in sales per month', min: -20, max: 30, step: 0.5, unit: '%' },
  { key: 'delay', label: 'Months until customers pay', min: 0, max: 6, step: 1 },
]
const run = (over = {}) => cashForecast({ ...m, growth: m.growth / 100, months: 24, ...over })
const f = computed(() => run())
const slow = computed(() => run({ sales: m.sales * 0.7 }))
const stats = computed(() => [
  { label: 'lowest bank balance in 24 months', value: money(f.value.low) + ' (month ' + f.value.lowMonth + ')', tone: f.value.low >= 0 ? ('good' as const) : ('bad' as const) },
  { label: 'the account is empty', value: f.value.emptyMonth === undefined ? 'never in this plan' : 'in month ' + f.value.emptyMonth, tone: f.value.emptyMonth === undefined ? ('good' as const) : ('bad' as const) },
  { label: 'money this plan really needs', value: money(f.value.need) },
  { label: 'money needed if sales are 30% lower', value: money(slow.value.need) },
  { label: 'total profit or loss over 24 months', value: money(f.value.profit) },
])
</script>

<template>
  <LabFrame title="24-month cash forecast" :fields="fields" :model="m" :stats="stats" note="Taxes and loan repayments are left out. Add them to the fixed costs, or use the spreadsheet.">
    <LineChart title="Bank balance at the end of each month" :series="[{ name: 'Your plan', color: 1, values: f.balance }, { name: 'Sales 30% lower', color: 2, values: slow.balance, dashed: true }]" x-label="Month" :format="short" />
  </LabFrame>
</template>
