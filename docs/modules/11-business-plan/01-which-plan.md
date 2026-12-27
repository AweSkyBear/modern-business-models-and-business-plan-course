# Which plan, for which reader?

> After this lesson you know what your reader wants to know, and do not write a page too many.

## Why it matters

A founder writes 48 pages in three months. The bank adviser reads the summary, two tables and the CV. The investor asks for ten slides. The foundation has its own form. And the founder’s own team has not opened it since. The plan was not bad. It had no reader in mind.

## Five forms

| Form | Length | For | When |
| --- | --- | --- | --- |
| **Canvas** | 1 page | yourself, the team | testing ideas |
| **One-page plan** | 1–2 pages | yourself, partners, first conversations | beginning, yearly review |
| **Business plan** | 10–20 pages + tables | bank, authority, guarantee, landlord | someone gives you money or trust |
| **Application** | their form | foundation, funding programme | exactly according to their criteria |
| **Pitch deck** | 10–12 slides | investors, competitions, large partners | a conversation is the aim |

If nobody needs it, a one-page plan plus cash forecast is enough. That is *not* lazy. What matters is that you update it.

## What readers really ask

- **Bank**: Will I get it back if things go badly? → own money, cautious scenario, security, experience
- **Employment office, funding body**: Can this person live on it? → own pay, qualification, realistic start
- **Foundation**: Does it serve our purpose, and can you carry it out? → effect, plan, budget
- **Investor**: How large can it get, and why you? → market, speed, team, evidence
- **Landlord**: Will the rent come every month, without trouble? → security, stable numbers, neighbours
- **Partner, co-founder**: Do I want to work with you? → aims, roles, values
- **You yourself**: Do I still believe in it when I read it soberly?

So before writing, put this sentence at the top (and delete it later): *“After reading, ___ should ___, although they are worried that ___.”*

## Language

- **Short sentences, normal words.** “We repair bicycles on the same day” instead of “We offer holistic mobility solutions”.
- **Numbers instead of adjectives.** Not “great interest”, but “54 of 600”.
- **Assumptions marked** as such.
- **Bad news first**, told by you. If the reader finds it themselves, they look for more.
- **One main idea per section**, in the first sentence.

## AI as a co-author?

AI can organise your notes, shorten, find gaps and play a critical bank adviser. That is useful. But a plan written *by* AI is easily recognised: smooth, long, with a market “growing
rapidly”. And in the conversation you must be able to explain every sentence. So: your notes, your numbers, your examples. AI may ask and cut. Check every figure it adds, or better, do not let it add any.

A good prompt for the end: *“You are an experienced, sceptical bank adviser. Here is my plan. Ask me the ten most uncomfortable questions, and quote the passage each time.”* Do not put confidential data in a tool whose terms you have not checked.

::: info 🎭 Three businesses
**Tempo** writes 12 pages for the bank and, out of this, a one-page version for the team. **Mira** needs a plan for only one thing: a scholarship for three months in Lisbon. Four pages, using the foundation’s criteria as headings. **Spoke**
shows the landlord two pages and a photo of the clean courtyard. That was his worry.
:::

## ▶ Walkthrough

<SequencePlayer
  title="One business, three readers"
  :actors="[
    { id: 'spoke', label: 'Spoke', icon: '🔧' },
    { id: 'bank', label: 'Bank', icon: '🏦' },
    { id: 'land', label: 'Landlord', icon: '🏠' },
    { id: 'city', label: 'City', icon: '🏛️' },
  ]"
  :steps="[
    { from: 'spoke', to: 'bank', label: 'plan, 12 pages', say: 'Spoke gives the bank the full plan, twelve pages.' },
    { from: 'bank', to: 'spoke', label: 'what if sales are 30% lower?', kind: 'res', say: 'The bank opens the cash table and asks about the cautious case.' },
    { from: 'spoke', to: 'land', label: 'the same 12 pages', say: 'The landlord receives the same twelve pages. He does not read them.' },
    { from: 'land', to: 'spoke', label: 'will it be loud and oily?', kind: 'error', say: 'His worry is a different one. Noise and oil in his courtyard.' },
    { from: 'spoke', to: 'land', label: '2 pages, photo, opening hours', say: 'Now he gets two pages with opening hours, a deposit and a photo of a clean workshop.' },
    { from: 'spoke', to: 'city', label: 'jobs, repairs, less waste', say: 'The city’s fund for repair receives numbers about apprentices and bicycles saved.' },
    { label: 'same facts, different question', over: ['bank', 'city'], say: 'Nothing was invented. Each one simply got the answer to their own question first.' },
  ]"
/>

## Common pitfalls

::: warning Length as proof of diligence
Thirty pages say: I could not decide what matters. Put details in the appendix.
:::

::: warning Filling in a template
Templates are a checklist, not a text. If a section does not fit your business, leave it out or say why.
:::

::: warning Never opened again
Compare the plan with reality once a month. Otherwise it was only a ticket for the loan.
:::

## Quiz

<Quiz :questions="[
  { q: 'What does a bank want to know above all?', options: ['Whether it will be repaid if things go badly', 'How large the business can become', 'Which software you use'], answer: 0, explain: 'It does not share in the success, only in the failure.' },
  { q: 'You are not looking for money. Which plan do you need?', options: ['One page plus a cash forecast, updated regularly', 'None', 'The 20-page version'], answer: 0, explain: 'The thinking is the benefit. Length is not.' },
  { q: 'What is the best use of AI for the plan?', options: ['Let it write everything', 'Let it invent market figures', 'Let it ask critical questions and cut text'], answer: 2, explain: 'You must be able to stand behind every sentence in the conversation.' },
]" />

## 📝 Add to your plan

Write your sentence: *“After reading, ___ should ___, although they are worried that ___.”* Choose the form that belongs to it.

## Key takeaways

- **The reader** decides on form and length.
- Everybody has a different **worry**. Answer it early.
- **Numbers instead of adjectives**, bad news first.
- AI may **ask and cut**. You are responsible for the content.
