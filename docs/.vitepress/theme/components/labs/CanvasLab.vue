<script setup lang="ts">
// Business Model Canvas that saves in the browser, loads three worked examples and exports Markdown.
import { computed } from 'vue'
import { useSaved } from '../../money'
import { download, mayReplace } from '../../files'
import './form.css'
const blocks = [
  ['partners', 'Key partners', 'Who do you depend on?'], ['activities', 'Key activities', 'What must you do well?'],
  ['resources', 'Key resources', 'What must you own or have?'], ['value', 'Value proposition', 'What gets better, for whom?'],
  ['relationships', 'Customer relationships', 'How do you keep them?'], ['channels', 'Channels', 'How do they find and receive it?'],
  ['segments', 'Customer segments', 'Who pays? Who uses?'], ['costs', 'Cost structure', 'What costs money, fixed and per sale?'],
  ['revenue', 'Revenue streams', 'Who pays what, how often?'],
] as const
type Key = (typeof blocks)[number][0]
type Canvas = Record<Key, string>
const examples: Record<string, Canvas> = {
  'Tempo (software)': {
    partners: 'Payment provider\nMusic teacher associations\nMusic schools', activities: 'Building and supporting the app\nTalking to teachers', resources: 'The product and its data\nTrust of the teacher community',
    value: 'Private music teachers stop chasing lesson money: scheduling, reminders and invoices in one place', relationships: 'Self-service, plus a human who answers within a day', channels: 'Teacher associations and forums\nReferrals\nSearch',
    segments: 'Self-employed music teachers with 15 to 50 pupils', costs: 'Fixed: €2,400 a month\nPer customer: €3 a month\nWinning a customer: €120', revenue: 'Subscription, €19 a month',
  },
  'Studio Mira (art)': {
    partners: 'Print shop\nTwo galleries\nPublishers', activities: 'Drawing\nNegotiating licences\nPacking orders', resources: 'The rights to every picture\nMailing list of 2,000 people',
    value: 'Buyers: a picture nobody else has\nPublishers: a recognisable style, on time', relationships: 'Monthly letter from the studio\nReturning clients', channels: 'Own shop\nFairs\nGalleries\nInstagram',
    segments: 'People decorating a home\nPublishers and brands\nHobby illustrators', costs: 'Fixed: €6,000 a year\nPrints: €12 each\nMostly her own time', revenue: 'Commissions, prints, licences, a brush pack, workshops',
  },
  'Spoke (repairs)': {
    partners: 'Parts wholesaler\nThree employers nearby\nBike shops without a workshop', activities: 'Repairing on time\nOrdering parts', resources: 'Two mechanics\nLocation near the station',
    value: 'Commuters get their bike back the same day', relationships: 'Yearly membership with a winter service\nText message when it is ready', channels: 'The street\nMaps and reviews\nEmployers',
    segments: 'Daily bike commuters within 3 km', costs: 'Fixed: €6,500 a month\nParts: €15 a job', revenue: 'Repairs, €65 on average\nMembership, €15 a month',
  },
}
const empty = Object.fromEntries(blocks.map((b) => [b[0], ''])) as Canvas
const c = useSaved('bm-canvas', { ...empty, name: '' })
const done = computed(() => blocks.filter(([k]) => c[k].trim()).length)
function fill(name: string, v: Canvas) {
  if (mayReplace(blocks.map(([k]) => c[k]))) Object.assign(c, v, { name })
}
const markdown = () => [`# Business Model Canvas: ${c.name || 'untitled'}`, '', ...blocks.flatMap(([k, t]) => [`## ${t}`, '', ...(c[k].trim() ? c[k].trim().split('\n').map((l) => `- ${l}`) : ['_empty_']), ''])].join('\n')
</script>

<template>
  <section class="form-box">
    <header><span class="badge">🧪 LAB</span><strong>Business Model Canvas</strong><span class="count">{{ done }} / 9 blocks</span></header>
    <div class="bar">Load an example:<button v-for="(v, k) in examples" :key="k" type="button" @click="fill(String(k), v)">{{ k }}</button><button type="button" @click="fill('', empty)">Clear</button></div>
    <label class="name">Business<input v-model="c.name" type="text" placeholder="Name of the business" /></label>
    <div class="canvas"><label v-for="[k, t, q] in blocks" :key="k" :style="{ gridArea: k }"><b>{{ t }}</b><small>{{ q }}</small><textarea v-model="c[k]" :rows="4" /></label></div>
    <div class="bar"><button type="button" class="main" @click="download('business-model-canvas.md', markdown())">Download (.md)</button></div>
    <p class="fine">Saved only in this browser. The canvas format was created by Strategyzer (strategyzer.com), licensed CC BY-SA 3.0.</p>
  </section>
</template>

<style scoped>
.name { font-size: 13px; font-weight: 600; }
.canvas { display: grid; gap: 8px; margin-top: 12px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
.canvas label { display: flex; flex-direction: column; padding: 10px; border: 1px solid var(--vp-c-divider); border-radius: 10px; font-size: 13px; grid-area: auto !important; }
.canvas small { color: var(--vp-c-text-2); line-height: 1.35; } .canvas textarea { flex: 1; font-size: 13px !important; }
</style>
