# Risks, scenarios & the pre-mortem

> After this lesson you can name the three things most likely to stop you, and what you will do then.

## Why it matters

Many plans contain a page of risks that nobody believes: “Risk: strong competition. Answer: we are better.” The reader understands: they have not thought about it. An honest risk page is one of the
strongest in the whole plan, because it shows that you can take bad news.

## The pre-mortem

The psychologist Gary Klein suggested a simple exercise. Imagine it is **two years from now and the business has failed. Completely.** Everybody involved takes ten minutes and writes down *why*.

The trick is in the grammar. “What could go wrong?” brings polite answers. “It *has* gone wrong. Why?” brings the truth. Do it with someone who likes you but is not in love with the idea.

## Sort

For each reason: how likely, how bad? Then take the three at the top and write five things for each:

| | Example Tempo |
| --- | --- |
| **Risk** | Associations do not recommend us |
| **Early sign** | fewer than 2 talks arranged by the end of February |
| **Prevent** | begin with the association that knows us from the pilot |
| **If it happens** | switch to music schools and shops for sheet music |
| **Stop rule** | under 35 new customers in the first quarter: change channel, fixed costs down to €1,500 |

The **early sign** is the most valuable. A risk is dangerous when you notice it too late.

## Typical risks by model

- **Subscription**: cancellations rise, cost of advertising rises
- **Marketplace**: one side is missing, sellers go around you
- **AI product**: provider changes price or offers the same, wrong results
- **Creative work**: one client, illness, rights
- **Shop, place**: building works, landlord, staff, season
- **Physical product**: supplier, faulty series, stock

And for everyone: **illness of the founder, a separation of the partners, late payment, a blocked account**.

## Which number is dangerous?

Not every mistake in the plan weighs the same. Change one number at a time by 20% and look at the result. This is what the [lab](/modules/10-operations/lab) does. For Spoke at 75%:

| Number 20% worse | Monthly result (planned €3,400) |
| --- | --- |
| Price | €826 |
| Sales | €1,420 |
| Fixed costs | €2,100 |
| Cost per sale | €2,806 |

Almost always price and sales are at the top. So that is where your tests, and your energy, belong. Not in the search for a cheaper phone contract.

## Stop rules

It is easier to decide to stop when you are not tired, proud or in debt. So write it down now: *If by ___ we do not have ___, then we will ___.* It is not pessimism. It protects your savings, relationships and
your next idea. And it lets you work without doubting every morning, because the question has been postponed until the date.

::: info 🎭 Three businesses
**Mira’s** pre-mortem brought up something nobody had thought of: her right hand. Since then she has had a disability insurance, and more income from licences than from hours. **Spoke** feared competition, but the most frequent answer was “the
landlord”. The lease now contains an option for five more years.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Two years from now, it failed"
  :actors="[
    { id: 'you', label: 'Founders', icon: '🙂' },
    { id: 'fr', label: 'Two friends', icon: '👭' },
    { id: 'list', label: 'Risk list', icon: '📋' },
  ]"
  :steps="[
    { from: 'you', to: 'fr', label: 'it has failed. Why?', say: 'The founders invite two friends for pizza. It is two years from now, they say, and Tempo is dead. Why?' },
    { from: 'fr', to: 'fr', label: '10 minutes of silent writing', say: 'Everybody writes for ten minutes on their own. Nobody comments.' },
    { from: 'fr', to: 'list', label: 'nobody cared in summer', kind: 'res', say: 'The first note: in summer everybody cancelled, because there were no lessons.' },
    { from: 'fr', to: 'list', label: 'Ben was ill, nobody could log in', kind: 'res', say: 'The second: Ben was ill for six weeks, and only he knew the passwords.' },
    { from: 'fr', to: 'list', label: 'you two stopped talking', kind: 'res', say: 'The third is quiet. You two had stopped talking to each other.' },
    { from: 'you', to: 'list', label: 'a sign and an answer for each', say: 'For each there is now an early sign and an answer. A holiday mode, shared passwords, a fixed breakfast every Monday.' },
    { label: 'cost: 2 pizzas', over: ['you', 'list'], say: 'None of the three had been in the business plan before.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="x97IzhB5bPo" title="Pre-Mortem: Avoid Project Failure with This Simple Trick!" author="Online PM Courses - Mike Clayton" />

## Common pitfalls

::: warning Only external risks
“The economy, the competition, the law.” The most common reasons are inside: money, health, the team, lack of focus.
:::

::: warning Twenty risks
Nobody reads that, and nobody watches it. Three with a sign, an answer and a date.
:::

::: warning Moving the stop rule
Have it kept by someone who is not you. You may only change it **before** the date, with a reason in writing.
:::

## Quiz

<Quiz :questions="[
  { q: 'Why does a pre-mortem work better than “what could go wrong”?', options: ['It is more dramatic', 'It takes longer', 'Failure is already assumed, so people dare to give the real reasons'], answer: 2, explain: 'Nobody has to appear as a pessimist if the failure is part of the game.' },
  { q: 'What does an early sign do?', options: ['Prevents the risk', 'Replaces the plan B', 'Tells you in time that it is happening'], answer: 2, explain: 'You then have weeks instead of days.' },
  { q: 'Which assumption should you test hardest, as a rule?', options: ['Electricity costs', 'Price and number of sales', 'The name'], answer: 1, explain: 'They move the result the most, and at the beginning you know the least about them.' },
]" />

## 📝 Add to your plan

Do the pre-mortem with two people. Write your **three** risks with an early sign, an answer and a stop rule.

## Key takeaways

- “It **has** failed. **Why?**” brings the truth.
- Three risks, each with **sign, answer, stop rule**.
- Price and sales are usually the **most dangerous numbers**.
- Write the stop rule while you are **calm**.
