# What a business model really is

> After this lesson you can explain how any business creates, delivers and captures value, and spot
> the one that forgot the third part.

## Why it matters

A photographer posts a picture that ten million people see. She earns nothing. A stock agency sells a
duller picture to four hundred companies and lives well from it. The first created enormous value and
captured none. This happens constantly in creative and digital work, because copying is free and
attention feels like success.

## Three verbs

**Create.** Something gets better for someone. Not “we offer a platform”, but “the teacher gets paid
without asking three times”.

**Deliver.** The improvement reaches the person: an app store, a van, a gallery wall, a Tuesday-evening
class.

**Capture.** Part of the improvement comes back to you as money. This is where price, payment and
timing live.

A model is complete when all three fit together. Change one and the others move too. If Mira sells an
original for €900, she needs a gallery and one buyer. If she sells the same picture as a €35 print, she needs a
print shop, packaging and hundreds of buyers. If she licenses it to a calendar publisher, she needs a contract.
**One picture, three businesses.**

## User, customer, payer

These can be one person or three:

| Business | Who uses it | Who pays | What the payer buys |
| --- | --- | --- | --- |
| Repair workshop | the cyclist | the cyclist | a working bicycle |
| Search engine | everyone | advertisers | attention at the right moment |
| Children’s music school | the child | the parents | progress, and a free hour |
| Museum | visitors | visitors, city, sponsors | culture, reputation |
| Software at work | the team | the head of department | fewer mistakes, a report |

Whenever user and payer differ, you have **two jobs to do**. The child must enjoy the lesson and the
parents must see progress. Do only the first and they cancel. Do only the second and the child quits.

## The equation behind every model

> **Profit = customers × purchases per customer × contribution per purchase − fixed costs**

*Contribution* is what one sale leaves after its own costs. The whole history of business models is a
search for new ways to move one of these four numbers:

- **More customers**: freemium, marketplaces, franchises.
- **More purchases**: subscriptions, consumables, memberships.
- **More contribution**: brand, licensing, better pricing.
- **Lower fixed costs**: working from home, print on demand, shared studios.

::: info 🎭 Three businesses
**Tempo** has a tiny contribution per month (€16) but collects it again and again. **Mira’s** licences have
almost no direct cost, so nearly the whole €400 is contribution. **Spoke** has a good contribution (€50) but high fixed
costs, so everything depends on how many repairs fill the day.
:::

## ▶ Walkthrough

<SequencePlayer
  title="One picture, three business models"
  :actors="[
    { id: 'mira', label: 'Mira', icon: '🎨' },
    { id: 'gal', label: 'Gallery', icon: '🖼️' },
    { id: 'pub', label: 'Publisher', icon: '📅' },
    { id: 'fans', label: 'Buyers', icon: '🙂' },
  ]"
  :steps="[
    { from: 'mira', to: 'gal', label: 'the original', say: 'Mira brings the original painting to a gallery. There is only one.' },
    { from: 'gal', to: 'mira', label: '450 of 900', kind: 'res', say: 'It sells for nine hundred. The gallery keeps half. Good money, but it happens only once.' },
    { from: 'mira', to: 'fans', label: 'print, 35 each', say: 'She sells prints of the same picture from her own shop. Each one leaves twenty-three euros.' },
    { from: 'fans', to: 'mira', label: '40 prints x 23', kind: 'res', say: 'Forty prints bring nine hundred and twenty, plus twenty hours of packing.' },
    { from: 'mira', to: 'pub', label: 'licence: calendar, 1 year', say: 'A publisher may print it in one calendar, in one country, for one year.' },
    { from: 'pub', to: 'mira', label: '400, no packing', kind: 'res', say: 'Four hundred for a few hours of negotiation. And she can license it again next year.' },
    { label: 'same creation, three captures', over: ['mira', 'fans'], say: 'The picture did not change. Who pays, for what, and how often did.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="oWZbWzAyHAE" title="Startup Business Models and Pricing | Startup School" author="Y Combinator" />

## Common pitfalls

::: warning “We will monetise later”
Sometimes true for companies with a lot of investor money and network effects. For everyone else, how
you get paid *is* part of the product. If nobody would pay today, find out why today.
:::

::: warning Describing the product instead of the value
“An AI-powered platform for creators” says nothing about what gets better. Finish the sentence “After
using this, our customer no longer has to…”.
:::

::: warning Forgetting one of the two customers
If users and payers are different people, plan for both. Most failed school apps were loved by one side.
:::

## Quiz

<Quiz :questions="[
  { q: 'A video goes viral with ten million views and earns nothing. Which part of the model is missing?', options: ['Capturing value', 'Creating value', 'Delivering value'], answer: 0, explain: 'People enjoyed it and it reached them. Nothing came back.' },
  { q: 'Who is the customer of a free search engine in the sense of paying?', options: ['The advertiser', 'The person searching', 'The website in the results'], answer: 0, explain: 'Users bring attention, advertisers pay for it. Both must be served.' },
  { q: 'Which change raises purchases per customer?', options: ['A cheaper office', 'A new logo', 'A membership with a yearly service'], answer: 2, explain: 'A membership turns one repair into a repeated relationship.' },
]" />

## 📝 Add to your plan

Write three short sentences: *We create… We deliver it through… We are paid by… for…* If user and
payer differ, name both.

## Key takeaways

- A model **creates, delivers and captures** value. The third is the one people forget.
- The same product can carry **several different businesses**.
- Separate **user, customer and payer**, and serve each of them.
- Every model moves one of four numbers: **customers, purchases, contribution, fixed costs**.
