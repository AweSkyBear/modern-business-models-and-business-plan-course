<script setup lang="ts">
// Horizontal bars with the value written next to each one. One measure, one colour.
import { computed } from 'vue'
const props = defineProps<{ title: string; rows: { name: string; value: number; note?: string }[]; format: (v: number) => string }>()
const top = computed(() => Math.max(1e-9, ...props.rows.map((r) => r.value)))
</script>

<template>
  <figure class="bl">
    <figcaption>{{ title }}</figcaption>
    <div v-for="r in rows" :key="r.name" class="row" :title="`${r.name}: ${format(r.value)}`">
      <span class="n">{{ r.name }}</span>
      <span class="t"><i :style="{ width: Math.max(0, r.value / top) * 100 + '%' }" /></span>
      <span class="v"><b>{{ format(r.value) }}</b><small v-if="r.note"> {{ r.note }}</small></span>
    </div>
  </figure>
</template>

<style scoped>
.bl { margin: 16px 0 0; }
figcaption { font-weight: 600; font-size: 14px; margin-bottom: 6px; }
.row { display: grid; grid-template-columns: 130px 1fr 150px; gap: 10px; align-items: center; padding: 5px 0; font-size: 13.5px; }
.n { color: var(--vp-c-text-2); line-height: 1.3; }
.t { height: 16px; border-left: 1px solid var(--chart-axis); }
i { display: block; height: 100%; background: var(--series-1); border-radius: 0 4px 4px 0; transition: width 0.2s; }
.v { font-variant-numeric: tabular-nums; } small { color: var(--vp-c-text-2); font-size: 12px; margin-left: 6px; }
@media (max-width: 520px) { .row { grid-template-columns: 90px 1fr 92px; } small { display: block; margin-left: 0; } }
</style>
