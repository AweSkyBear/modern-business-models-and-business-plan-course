<script setup lang="ts">
import { computed } from 'vue'
import LabFrame from '../LabFrame.vue'
import BarList from './BarList.vue'
import { market } from '../../../../../labs/model'
import { money, short, pct, useSaved } from '../../money'
const m = useSaved('bm-market', { people: 40000, fit: 35, reach: 25, adopt: 5, yearly: 228, need: 150 })
const fields = [
  { key: 'people', label: 'People or firms in the group you can count', min: 0, max: 1000000000, step: 100 },
  { key: 'fit', label: 'Have the problem badly enough', min: 0, max: 100, step: 1, unit: '%' },
  { key: 'reach', label: 'You can really reach in three years', min: 0, max: 100, step: 1, unit: '%' },
  { key: 'adopt', label: 'Of those, become customers', min: 0, max: 100, step: 0.5, unit: '%' },
  { key: 'yearly', label: 'Spend per customer per year', min: 1, max: 10000000, step: 1, unit: 'money' },
  { key: 'need', label: 'Customers you need to break even', min: 1, max: 1000000, step: 1 },
]
const r = computed(() => market({ people: m.people, fit: m.fit / 100, reach: m.reach / 100, adopt: m.adopt / 100, yearly: m.yearly }))
const reachable = computed(() => (m.people * m.fit * m.reach) / 10000)
const share = computed(() => (reachable.value > 0 ? m.need / reachable.value : Infinity))
const rows = computed(() => [
  { name: 'Everyone counted', value: r.value.total },
  { name: 'With the problem', value: r.value.fit },
  { name: 'Within reach', value: r.value.reach },
  { name: 'Your estimate', value: r.value.revenue },
])
const stats = computed(() => [
  { label: 'customers in your estimate', value: Math.round(r.value.customers).toLocaleString('en-US') },
  { label: 'yearly sales from them', value: money(r.value.revenue) },
  { label: 'share of reachable buyers you need just to survive', value: share.value > 1 ? 'more than all of them' : pct(share.value, 1), tone: share.value <= 0.05 ? ('good' as const) : ('bad' as const) },
])
</script>

<template>
  <LabFrame title="Bottom-up market estimate" :fields="fields" :model="m" :stats="stats" note="Write down the source of every number. An estimate without sources is a wish.">
    <BarList title="Yearly sales at each step" :rows="rows" :format="short" />
  </LabFrame>
</template>
