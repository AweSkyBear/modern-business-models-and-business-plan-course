<script setup lang="ts">
import { computed } from 'vue'
import LabFrame from '../LabFrame.vue'
import BarList from './BarList.vue'
import { audienceModels } from '../../../../../labs/model'
import { money, short, pct, useSaved } from '../../money'
const m = useSaved('bm-audience', { visitors: 20000, pages: 2, rpm: 5, sponsorCpm: 25, sponsorSlots: 2, affiliateRate: 0.5, affiliateFee: 8, productRate: 0.5, productPrice: 24, memberRate: 0.5, memberPrice: 6 })
const fields = [
  { key: 'visitors', label: 'People you reach per month', min: 0, max: 10000000, step: 1000 },
  { key: 'pages', label: 'Ads: pages or views per person', min: 0, max: 50, step: 0.5 },
  { key: 'rpm', label: 'Ads: your income per 1,000 views', min: 0, max: 100, step: 0.5, unit: 'money' },
  { key: 'sponsorCpm', label: 'Sponsor: price per 1,000 people', min: 0, max: 200, step: 1, unit: 'money' },
  { key: 'sponsorSlots', label: 'Sponsor: slots sold per month', min: 0, max: 20, step: 1 },
  { key: 'affiliateRate', label: 'Affiliate: people who buy', min: 0, max: 10, step: 0.1, unit: '%' },
  { key: 'affiliateFee', label: 'Affiliate: commission per sale', min: 0, max: 1000, step: 1, unit: 'money' },
  { key: 'productRate', label: 'Product: people who buy', min: 0, max: 10, step: 0.1, unit: '%' },
  { key: 'productPrice', label: 'Product: you keep per sale', min: 0, max: 5000, step: 1, unit: 'money' },
  { key: 'memberRate', label: 'Members: share of audience', min: 0, max: 10, step: 0.1, unit: '%' },
  { key: 'memberPrice', label: 'Members: you keep per month', min: 0, max: 1000, step: 1, unit: 'money' },
]
const rows = computed(() => audienceModels({ ...m, affiliateRate: m.affiliateRate / 100, productRate: m.productRate / 100, memberRate: m.memberRate / 100 }).map((r) => ({ ...r, note: m.visitors ? money((r.value / m.visitors) * 1000) + ' per 1,000' : '' })))
const best = computed(() => [...rows.value].sort((a, b) => b.value - a.value)[0])
const ads = computed(() => (m.pages * m.rpm) / 1000)
const stats = computed(() => [
  { label: 'strongest single model with these numbers', value: best.value.name, tone: 'good' as const },
  { label: 'its income per month', value: money(best.value.value) },
  { label: 'people you would need to earn 2,000 a month from display ads alone', value: ads.value > 0 ? Math.round(2000 / ads.value).toLocaleString('en-US') : 'impossible' },
])
</script>

<template>
  <LabFrame title="One audience, five models" :fields="fields" :model="m" :stats="stats" note="The starting values are illustrations, not benchmarks. Replace them with your own as soon as you have any.">
    <BarList title="Income per month by model" :rows="rows" :format="money" />
  </LabFrame>
</template>
