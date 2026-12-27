<script setup lang="ts">
// Rubric for judging any business plan. Scores stay in the browser.
import { computed } from 'vue'
import { useSaved } from '../../money'
import './form.css'
const items = [
  ['customer', 'Customer', 'I could go out and find ten of these customers this week.'],
  ['problem', 'Evidence', 'There is proof that people pay, sign or change behaviour, not only that they like it.'],
  ['offer', 'Offer', 'One sentence says what gets better for the customer, compared with what they do today.'],
  ['market', 'Market', 'The market is counted from the bottom up, with sources.'],
  ['rivals', 'Competition', 'Real alternatives are named, including doing nothing.'],
  ['price', 'Price', 'The price has a reason other than cost or the cheapest competitor.'],
  ['channel', 'Channel', 'It says how the next ten customers will be won and what each one costs.'],
  ['numbers', 'Numbers', 'Contribution, break-even and lowest cash point are there and agree with the text.'],
  ['risk', 'Risk', 'The most dangerous assumption is named, with a test and a date.'],
  ['ask', 'Request', 'The reader knows exactly what is asked of them and what happens next.'],
] as const
const s = useSaved('bm-review', Object.fromEntries(items.map((i) => [i[0], -1])) as Record<string, number>)
const total = computed(() => items.reduce((n, [k]) => n + Math.max(0, s[k]), 0))
const rated = computed(() => items.filter(([k]) => s[k] >= 0).length)
const gaps = computed(() => items.filter(([k]) => s[k] === 0).map((i) => i[1]))
const verdict = computed(() => (rated.value < items.length ? 'Rate all ten points to see the result.' : gaps.value.length ? `Fix first: ${gaps.value.join(', ')}. One missing answer can sink a plan with a high score.` : total.value >= 16 ? 'Ready to show to someone who will argue with you.' : 'Nothing is missing, but several answers are thin. Strengthen the ones you rated 1.'))
const reset = () => items.forEach(([k]) => (s[k] = -1))
</script>

<template>
  <section class="form-box">
    <header><span class="badge">🧪 LAB</span><strong>Plan review: ten questions</strong><span class="count">{{ total }} / 20 points</span></header>
    <fieldset v-for="[k, t, q] in items" :key="k"><legend>{{ t }}</legend><p>{{ q }}</p>
      <label v-for="(l, v) in ['0 · missing', '1 · partly', '2 · convincing']" :key="v" :class="{ on: s[k] === v }"><input v-model="s[k]" type="radio" :name="'r-' + k" :value="v" />{{ l }}</label>
    </fieldset>
    <p class="v" aria-live="polite">{{ verdict }}</p>
    <div class="bar"><button type="button" @click="reset">Start again</button></div>
  </section>
</template>

<style scoped>
fieldset { border: 0; border-bottom: 1px solid var(--vp-c-divider); padding: 10px 0; margin: 0; display: flex; flex-wrap: wrap; gap: 6px 8px; }
legend { font-weight: 600; font-size: 14px; float: left; width: 110px; } fieldset p { flex: 1 1 calc(100% - 118px); min-width: 220px; margin: 0 !important; font-size: 14px; line-height: 1.5; }
label { font-size: 13px; padding: 4px 10px; border: 1px solid var(--vp-c-divider); border-radius: 8px; cursor: pointer; } label.on { border-color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); }
input { margin-right: 6px; accent-color: var(--vp-c-brand-1); } .v { padding: 12px 16px; border-radius: 10px; background: var(--vp-c-brand-soft); font-weight: 600; }
</style>
