<script setup lang="ts">
import { computed, onMounted, reactive, watch } from 'vue'
import LabFrame from '../LabFrame.vue'
import BarList from './BarList.vue'
import { incomeMix, type Stream } from '../../../../../labs/model'
import { read, write } from '../../money'
import { money, short, pct, useSaved } from '../../money'
const m = useSaved('bm-mix', { fixed: 6000, admin: 500, target: 24000 })
const fields = [
  { key: 'fixed', label: 'Fixed costs per year (studio, tools, insurance)', min: 0, max: 1000000, step: 100, unit: 'money' },
  { key: 'admin', label: 'Unpaid hours per year (email, accounts, posting)', min: 0, max: 3000, step: 10 },
  { key: 'target', label: 'What you need per year, before tax', min: 0, max: 1000000, step: 500, unit: 'money' },
]
const example: Stream[] = [
  { name: 'Commissions', units: 24, price: 600, cost: 0, hours: 15 },
  { name: 'Prints', units: 240, price: 35, cost: 12, hours: 0.5 },
  { name: 'Licences', units: 10, price: 400, cost: 0, hours: 3 },
  { name: 'Brush pack', units: 200, price: 24, cost: 3, hours: 0.3 },
  { name: 'Workshops', units: 10, price: 360, cost: 80, hours: 6 },
]
const box = reactive({ streams: example.map((s) => ({ ...s })) })
onMounted(() => {
  const saved = read<Stream[]>('bm-streams')
  if (Array.isArray(saved) && saved.length) box.streams = saved
  watch(() => box.streams, (v) => write('bm-streams', v), { deep: true })
})
const clean = computed(() => box.streams.map((s) => ({ name: s.name || 'Unnamed', units: +s.units || 0, price: +s.price || 0, cost: +s.cost || 0, hours: +s.hours || 0 })))
const r = computed(() => incomeMix(clean.value, m.fixed, m.admin))
const rows = computed(() => r.value.rows.map((x) => ({ name: x.name, value: x.income, note: Number.isFinite(x.perHour) ? money(x.perHour) + '/h' : '' })))
const stats = computed(() => [
  { label: 'left for you per year, before tax', value: money(r.value.profit), tone: r.value.profit >= m.target ? ('good' as const) : ('bad' as const) },
  { label: 'per hour, unpaid hours included', value: money(r.value.perHour) },
  { label: 'of your income comes from the largest stream', value: pct(r.value.topShare), tone: r.value.topShare <= 0.5 ? ('good' as const) : ('bad' as const) },
  { label: 'hours of work per week, over 46 weeks', value: (r.value.hours / 46).toFixed(0) },
])
const cols: [keyof Stream, string][] = [['units', 'Sales a year'], ['price', 'Price'], ['cost', 'Cost each'], ['hours', 'Hours each']]
</script>

<template>
  <LabFrame title="Creative income mix" :fields="fields" :model="m" :stats="stats">
    <div class="wrap"><table>
      <thead><tr><th>Income stream</th><th v-for="c in cols" :key="c[0]">{{ c[1] }}</th><th /></tr></thead>
      <tbody><tr v-for="(s, i) in box.streams" :key="i">
        <td><input v-model="s.name" aria-label="Stream name" class="w" /></td>
        <td v-for="c in cols" :key="c[0]"><input v-model.number="(s as any)[c[0]]" type="number" min="0" step="any" :aria-label="s.name + ': ' + c[1]" /></td>
        <td><button type="button" :aria-label="'Remove ' + s.name" @click="box.streams.splice(i, 1)">✕</button></td>
      </tr></tbody>
    </table></div>
    <p class="b"><button type="button" :disabled="box.streams.length >= 8" @click="box.streams.push({ name: 'New stream', units: 10, price: 50, cost: 0, hours: 1 })">+ Add a stream</button><button type="button" @click="box.streams = example.map((s) => ({ ...s }))">Reset to Studio Mira</button></p>
    <BarList title="Income per year after direct costs" :rows="rows" :format="money" />
  </LabFrame>
</template>

<style scoped>
.wrap { overflow-x: auto; margin-top: 14px; }
table { display: table; width: 100%; margin: 0; } th, td { padding: 4px 6px; }
input { width: 78px; padding: 4px 6px; border: 1px solid var(--vp-c-divider); border-radius: 6px; background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); font-size: 14px; }
.w { width: 118px; } .b { display: flex; gap: 16px; margin: 8px 0 0 !important; font-size: 13px; } .b button { color: var(--vp-c-brand-1); } button:disabled { opacity: 0.4; }
</style>
