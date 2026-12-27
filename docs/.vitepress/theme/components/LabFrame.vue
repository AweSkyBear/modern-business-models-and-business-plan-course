<script setup lang="ts">
// Shared shell for every interactive lab: inputs on top, headline numbers, then the chart (slot).
import { currency, useCurrency } from '../money'

export interface Field {
  key: string
  label: string
  min: number
  max: number
  step: number
  unit?: 'money' | '%' | string
}
export interface Stat { label: string; value: string; tone?: 'good' | 'bad' }
defineProps<{ title: string; fields: Field[]; model: Record<string, any>; stats?: Stat[]; note?: string }>()
useCurrency()

function set(model: Record<string, any>, f: Field, raw: string) {
  const v = Number(raw)
  if (raw === '' || !Number.isFinite(v)) return
  model[f.key] = Math.min(f.max, Math.max(f.min, v))
}
</script>

<template>
  <section class="lab">
    <header>
      <span class="badge">🧪 LAB</span>
      <strong>{{ title }}</strong>
      <label class="cur">Currency
        <select v-model="currency"><option v-for="c in ['€', '$', '£', '¤']" :key="c">{{ c }}</option></select>
      </label>
    </header>
    <div class="fields">
      <label v-for="f in fields" :key="f.key">
        <span>{{ f.label }}</span>
        <span class="in">
          <em v-if="f.unit === 'money'">{{ currency }}</em>
          <input
            type="number" inputmode="decimal" :min="f.min" :max="f.max" :step="f.step" :value="model[f.key]"
            @change="set(model, f, ($event.target as HTMLInputElement).value); ($event.target as HTMLInputElement).value = model[f.key]"
          />
          <em v-if="f.unit && f.unit !== 'money'">{{ f.unit }}</em>
        </span>
        <input
          v-if="f.max - f.min <= 5000" type="range" :aria-label="f.label" :min="f.min" :max="f.max" :step="f.step" :value="model[f.key]"
          @input="set(model, f, ($event.target as HTMLInputElement).value)"
        />
      </label>
    </div>
    <div v-if="stats?.length" class="stats" aria-live="polite">
      <div v-for="s in stats" :key="s.label" :class="s.tone">
        <b>{{ s.tone === 'bad' ? '▲ ' : s.tone === 'good' ? '✔ ' : '' }}{{ s.value }}</b><span>{{ s.label }}</span>
      </div>
    </div>
    <slot />
    <p v-if="note" class="note">{{ note }}</p>
  </section>
</template>

<style scoped>
.lab { margin: 24px 0; padding: 14px 18px 18px; border: 1px solid var(--vp-c-brand-1); border-radius: 14px; background: var(--vp-c-bg); }
header { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.badge { font-size: 11px; font-weight: 700; letter-spacing: 0.06em; background: var(--vp-c-brand-1); color: var(--on-brand); padding: 2px 8px; border-radius: 999px; }
.cur { margin-left: auto; font-size: 12px; color: var(--vp-c-text-2); }
select, input[type='number'] { border: 1px solid var(--vp-c-divider); border-radius: 6px; padding: 3px 6px; background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); }
.fields { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px 20px; margin: 14px 0; }
.fields label { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: var(--vp-c-text-2); justify-content: flex-end; }
.in { display: flex; gap: 5px; align-items: center; }
.in input { width: 110px; font-size: 15px; }
em { font-style: normal; }
input[type='range'] { width: 100%; accent-color: var(--vp-c-brand-1); }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
.stats div { padding: 10px 12px; border-radius: 10px; background: var(--vp-c-bg-soft); border-left: 3px solid var(--vp-c-divider); }
.stats .good { border-color: var(--vp-c-success-1); } .stats .bad { border-color: var(--vp-c-danger-1); }
.stats b { display: block; font-size: 19px; color: var(--vp-c-text-1); }
.stats span { font-size: 12.5px; color: var(--vp-c-text-2); line-height: 1.35; display: block; }
.note { font-size: 13px; color: var(--vp-c-text-2); margin: 12px 0 0 !important; line-height: 1.5; }
</style>
