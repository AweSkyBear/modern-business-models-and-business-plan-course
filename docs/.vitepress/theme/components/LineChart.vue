<script setup lang="ts">
// Small line chart: crosshair + tooltip on pointer or arrow keys, legend, and a table view of the same numbers.
import { computed, ref } from 'vue'

interface Series { name: string; values: number[]; color: 1 | 2 | 3; dashed?: boolean }
const props = withDefaults(
  defineProps<{ title: string; series: Series[]; xLabel: string; format: (v: number) => string; xStep?: number; max?: number }>(),
  { xStep: 1 },
)
const W = 720, H = 280, L = 62, R = 14, T = 12, B = 40
const hover = ref<number>()
const table = ref(false)

const n = computed(() => Math.max(2, ...props.series.map((s) => s.values.length)))
const all = computed(() => props.series.flatMap((s) => s.values).filter(Number.isFinite))
const ticks = computed(() => {
  const lo = Math.min(0, ...all.value)
  const hi = props.max ?? Math.max(lo + 1e-6, ...all.value)
  const raw = (hi - lo) / 4
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= raw * 0.999)!
  const out: number[] = []
  for (let v = Math.floor(lo / step) * step; v < hi + step * 0.999; v += step) out.push(+v.toPrecision(10))
  return out
})
const x = (i: number) => L + (i * (W - L - R)) / (n.value - 1)
const y = (v: number) => {
  const a = ticks.value[0], b = ticks.value.at(-1)!
  return T + (1 - (v - a) / (b - a)) * (H - T - B)
}
const xt = computed(() => {
  const last = (n.value - 1) * props.xStep
  const step = [1, 2, 5, 10, 20, 25, 50, 100, 200].find((s) => last / s <= 8) ?? last
  return Array.from({ length: Math.floor(last / step) + 1 }, (_, i) => i * step)
})
const path = (v: number[]) => v.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p).toFixed(1)}`).join('')
const xText = (i: number) => +(i * props.xStep).toFixed(1)
const rows = computed(() => {
  const every = Math.max(1, Math.ceil((n.value - 1) / 12))
  return Array.from({ length: n.value }, (_, i) => i).filter((i) => i % every === 0 || i === n.value - 1)
})
function move(e: PointerEvent) {
  const box = (e.currentTarget as SVGElement).getBoundingClientRect()
  const px = ((e.clientX - box.left) / box.width) * W
  hover.value = Math.max(0, Math.min(n.value - 1, Math.round(((px - L) / (W - L - R)) * (n.value - 1))))
}
function key(e: KeyboardEvent) {
  const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
  if (!d) return
  e.preventDefault()
  hover.value = Math.max(0, Math.min(n.value - 1, (hover.value ?? 0) + d))
}
</script>

<template>
  <figure class="lc">
    <figcaption>{{ title }}</figcaption>
    <div class="legend">
      <span v-for="s in series" :key="s.name"><i :class="[`c${s.color}`, { dashed: s.dashed }]" />{{ s.name }}</span>
      <button type="button" @click="table = !table">{{ table ? 'Show chart' : 'Show table' }}</button>
    </div>
    <div v-if="!table" class="plot">
      <svg
        :viewBox="`0 0 ${W} ${H}`" role="img" :aria-label="`${title}. Use the arrow keys to read values, or show the table.`"
        tabindex="0" @pointermove="move" @pointerleave="hover = undefined" @keydown="key" @blur="hover = undefined"
      >
        <g v-for="t in ticks" :key="t">
          <line :x1="L" :x2="W - R" :y1="y(t)" :y2="y(t)" :class="t === 0 ? 'axis' : 'grid'" />
          <text :x="L - 8" :y="y(t) + 4" text-anchor="end">{{ format(t) }}</text>
        </g>
        <text v-for="t in xt" :key="'x' + t" :x="x(t / xStep)" :y="H - B + 18" text-anchor="middle">{{ t }}</text>
        <text :x="(L + W - R) / 2" :y="H - 4" text-anchor="middle">{{ xLabel }}</text>
        <line v-if="hover !== undefined" :x1="x(hover)" :x2="x(hover)" :y1="T" :y2="H - B" class="axis" />
        <path v-for="s in series" :key="s.name" :d="path(s.values)" :class="[`s${s.color}`, { dash: s.dashed }]" />
        <template v-if="hover !== undefined">
          <circle v-for="s in series.filter((q) => q.values[hover!] !== undefined)" :key="s.name" :cx="x(hover)" :cy="y(s.values[hover])" r="5" :class="`d${s.color}`" />
        </template>
      </svg>
      <div v-if="hover !== undefined" class="tip" :style="hover > n / 2 ? { left: '72px' } : { right: '14px' }">
        <div class="tx">{{ xLabel }}: {{ xText(hover) }}</div>
        <div v-for="s in series" :key="s.name"><i :class="[`c${s.color}`, { dashed: s.dashed }]" /><strong>{{ s.values[hover] === undefined ? 'done' : format(s.values[hover]) }}</strong> {{ s.name }}</div>
      </div>
    </div>
    <table v-else>
      <thead><tr><th>{{ xLabel }}</th><th v-for="s in series" :key="s.name">{{ s.name }}</th></tr></thead>
      <tbody><tr v-for="i in rows" :key="i"><td>{{ xText(i) }}</td><td v-for="s in series" :key="s.name">{{ s.values[i] === undefined ? '–' : format(s.values[i]) }}</td></tr></tbody>
    </table>
  </figure>
</template>

<style scoped>
.lc { margin: 14px 0 0; }
figcaption { font-weight: 600; font-size: 14px; }
.legend { display: flex; flex-wrap: wrap; gap: 4px 16px; font-size: 13px; color: var(--vp-c-text-2); align-items: center; margin: 4px 0; }
.legend button { margin-left: auto; color: var(--vp-c-brand-1); font-size: 13px; }
i { display: inline-block; width: 16px; border-top: 3px solid; margin-right: 6px; vertical-align: middle; }
i.dashed { border-top-style: dashed; }
.c1 { border-color: var(--series-1); } .c2 { border-color: var(--series-2); } .c3 { border-color: var(--series-3); }
.plot { position: relative; }
svg { width: 100%; height: auto; display: block; touch-action: pan-y; }
svg:focus-visible { outline: 2px solid var(--vp-c-brand-1); }
text { font-size: 12px; fill: var(--vp-c-text-2); }
.grid { stroke: var(--chart-grid); } .axis { stroke: var(--chart-axis); }
path { fill: none; stroke-width: 2; stroke-linejoin: round; }
.dash { stroke-dasharray: 6 4; }
.s1 { stroke: var(--series-1); } .s2 { stroke: var(--series-2); } .s3 { stroke: var(--series-3); }
circle { stroke: var(--vp-c-bg); stroke-width: 2; }
.d1 { fill: var(--series-1); } .d2 { fill: var(--series-2); } .d3 { fill: var(--series-3); }
.tip { position: absolute; top: 8px; padding: 8px 12px; font-size: 13px; line-height: 1.5; border-radius: 8px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); pointer-events: none; }
.tx { color: var(--vp-c-text-2); }
table { display: table; width: 100%; font-variant-numeric: tabular-nums; }
@media (max-width: 520px) { text { font-size: 18px; } }
</style>
