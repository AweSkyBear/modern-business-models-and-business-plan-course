# Packages, tiers & the psychology of choice

> After this lesson you can turn one offer into three that help people to choose, without tricks.

## Why it matters

One offer produces the question “yes or no?”. Three offers produce “which one?”. It is one of the few almost magical effects in business. But a price list with nine packages and
40 ticks produces a third question: “shall I do it tomorrow?”

## Three packages

| | Small | **Middle** | Large |
| --- | --- | --- | --- |
| For whom | is trying it, small need | the typical customer | needs safety, speed, support |
| Role | makes starting easy | should bring most sales | shows what is possible, makes the middle look reasonable |
| Price (rule of thumb) | 1× | 2× | 4–5× |

Build the **middle one first**: what does the typical customer need for a good result? Then take something away for Small. For Large add things that are **valuable to a few and
cost you little**, or that really cost more and are well paid.

Differences should come from **benefit**, not from cruelty. “Small: 5 pupils” is fine. “Small: export only on Mondays” is not.

**Spoke’s board:**

| Quick €29 | **Commuter €65** | Like new €140 |
| --- | --- | --- |
| Brakes and lights safe | plus gears, chain, wheels, wash | plus bearings, cables, all wearing parts checked |
| while you wait | the same day | two days, replacement bike included |

## What we know about choosing

- **Anchoring**: the first number influences the next ones. Show the large package first or on the left, if it is a real offer.
- **Compromise**: many choose the middle. So the middle should really be the best one for most people.
- **Too much choice** can paralyse. The research is mixed, but few clear options rarely do harm.
- **Loss** weighs more than gain: “stop losing €35 a month” works more strongly than “earn €35”.
- **Round or odd**: €19.99 signals a bargain, €20 quality. Match it to your brand and do not expect miracles.
- **Paying hurts**: yearly payment, packages and memberships hurt once instead of every time.

These effects are real but smaller than books about them promise. A good offer with a plain price list beats a bad one with every trick.

## Bundles

A bundle makes sense if the parts complete each other, or if different customers want different parts. Mira’s “Studio set”: print €35 + brush pack €24 + postcards €8 = €67, together for
€55. It raises the average purchase, and the additional cost is small.

## Where is the line?

| Fair | Not fair |
| --- | --- |
| “Most popular”, if it is true | “Most popular”, invented |
| Offer ends on Sunday, and it does | a countdown that starts again on every visit |
| Yearly price with the total shown | “only €8”, and €96 in small print |
| Extra costs shown at once | fees that appear in the last step |

The right-hand column is called *dark patterns*. Many are illegal in the EU and elsewhere. And customers who feel cheated do not come back.

::: info 🎭 Three businesses
**Tempo** had five plans with differences nobody understood. Today: Solo €24, Studio (up to 5 teachers) €79. A free pause for the holidays. **Mira** offers commissions in three sizes, with a
clear limit on changes. Since then hardly anybody haggles, they choose a smaller size instead. **Spoke**: before the board 40% took the cheapest, afterwards 60% took “Commuter”.
:::

## ▶ Walkthrough

<SequencePlayer
  title="From one price to three"
  :actors="[
    { id: 'mira', label: 'Mira', icon: '🎨' },
    { id: 'list', label: 'Price list', icon: '📋' },
    { id: 'cust', label: 'Family', icon: '👨‍👩‍👧' },
  ]"
  :steps="[
    { from: 'cust', to: 'mira', label: 'portrait of our house?', say: 'A family asks for a drawing of their house. Until now there was only one price: six hundred euros.' },
    { from: 'cust', to: 'mira', label: 'hmm, we will think about it', kind: 'error', say: 'Yes or no? They say they will think about it, and never write again.' },
    { from: 'mira', to: 'list', label: 'small 280, classic 600, big 1,400', say: 'Mira builds three packages. Small as a sketch, Classic in colour, Large with frame, garden and dog.' },
    { from: 'list', to: 'cust', label: 'which one fits?', say: 'The next family sees three possibilities.' },
    { from: 'cust', to: 'list', label: 'is the small one enough for us?', kind: 'res', say: 'They do not ask whether, but which. They talk about where it will hang.' },
    { from: 'cust', to: 'mira', label: 'Classic, please', kind: 'res', say: 'They choose Classic at six hundred euros, exactly what the first family found too expensive.' },
    { label: 'the picture was the same', over: ['mira', 'cust'], say: 'The price stood alone before. Now it stands between two others and makes sense.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="4hjiRmgmHiU" title="How To Price For B2B | Startup School" author="Y Combinator" />

## Common pitfalls

::: warning Packages out of your own organisation
Customers do not care which department does it. Name packages after them: Commuter, Family, Studio.
:::

::: warning A small one that is too good
If 90% take Small, it contains too much, or Middle too little.
:::

::: warning “Price on request”
Sometimes necessary, often cowardly. Give at least a starting price. It saves both sides time.
:::

## Quiz

<Quiz :questions="[
  { q: 'What does a second and third package change?', options: ['The question: from “whether” to “which one”', 'The costs', 'The tax'], answer: 0, explain: 'It invites comparison within your own offers and not only with others.' },
  { q: 'What is the purpose of the large package?', options: ['It serves a few well and makes the middle look reasonable', 'Everyone should buy it', 'It fills the page'], answer: 0, explain: 'It must be a real offer, though. Some will buy it.' },
  { q: 'A countdown restarts on every visit. What is that?', options: ['Clever marketing', 'Anchoring', 'A dark pattern, and illegal in many places'], answer: 2, explain: 'False urgency destroys trust and can lead to warnings and fines.' },
]" />

## 📝 Add to your plan

Design **three packages** with names, prices and one sentence “for whom”. Show them to three people and ask only: “Which one would you take, and why?”

## Key takeaways

- Three packages turn **“whether” into “which one”**.
- Build the **middle** first. It should honestly be the best for most.
- Psychology helps a **good offer**. It does not save a bad one.
- No **false urgency**, no hidden costs.
