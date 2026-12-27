# Build the plan

> After this step you have a complete plan with checked numbers, as a file.

## Why it matters

Up to now you have collected. Now everything has to fit together: the price in the text and in the table, the channel and the number of customers, the risk and the reserve. This is where weak points become visible. It is good that you see them first.

## How to proceed

1. **Look at the example.** Click “Load the finished Tempo plan” and read it once from top to bottom, in five minutes. Then “Start with an empty plan”.
2. **Write in this order**: 2 → 3 → 6 → 4 → 5 → 7 → 8 → 9 → 10 → 11 → 1. Take the sentences from your notes.
3. **Numbers**: enter the values from [module 08](/modules/08-numbers/lab). The builder calculates break-even and money needed, and complains if something does not add up.
4. **Stop after 90 minutes.** Continue tomorrow.
5. **Download**, and add the monthly tables from the [spreadsheet](/reference/templates).

The builder saves in this browser. Still, download a copy after each session.

<PlanBuilder />

## Reading the warnings

| Warning | What usually helps |
| --- | --- |
| Every sale loses money | price, or a different model. More sales make it worse |
| Does not cover its costs within three years | [levers in the lab](/modules/02-digital-products/lab): price first, then churn |
| Runs out of money | need less (smaller start, pre-sales) before you ask for more |
| Little spare cash | postpone a fixed cost until a certain number of customers is reached |

## The numbers in the builder

They work with a simple model: a constant number of new customers a month, a constant share that returns. This is good for checking whether the plan is of the right order of magnitude. It does **not** know about seasons, taxes, VAT, loan repayments or late payments. For a bank you need the spreadsheet as well.

One-time sales (art, repairs, projects): enter “buy again” honestly. If a quarter of a month’s customers come back the next month, enter 25. For weddings 0.

## Attack your own plan

When all the sections are filled in, leave it for a day. Then:

1. **Rate** it with the [ten questions](/modules/11-business-plan/lab). No zero may remain.
2. **Recalculate** three numbers in the text by hand.
3. **Read the summary aloud.** Where you stumble, the reader will stumble too.
4. **Delete** every adjective that has no number next to it.
5. **Halve** the new customers in the builder. What happens? Write the answer in section 10.

## ▶ Walkthrough

<SequencePlayer
  title="Four rounds until it holds"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'plan', label: 'Plan', icon: '📄' },
    { id: 'check', label: 'Number check', icon: '🧮' },
    { id: 'crit', label: 'Critical friend', icon: '👓' },
  ]"
  :steps="[
    { from: 'you', to: 'plan', label: 'round 1: everything in', say: 'Round one. All sections are filled in, some of them badly. That is allowed.' },
    { from: 'plan', to: 'check', label: 'does it add up?', say: 'The numbers are checked.' },
    { from: 'check', to: 'you', label: 'short by 17,700', kind: 'error', say: 'The plan is short of seventeen thousand seven hundred euros. Better to hear it from a table than from the bank.' },
    { from: 'you', to: 'plan', label: 'round 2: price, churn, channel', say: 'Round two. Not more money, but a better model: price, cancellations, channel.' },
    { from: 'check', to: 'you', label: 'needs 21,300, reserve 8,700', kind: 'res', say: 'Now thirty thousand is enough, with a reserve.' },
    { from: 'plan', to: 'crit', label: 'round 3: please be unfriendly', say: 'Round three. A friend gets it with the request to be unfriendly.' },
    { from: 'crit', to: 'you', label: 'what do you do in July?', kind: 'res', say: 'He asks only one thing: what do teachers do in July? Nobody had thought of it.' },
    { from: 'you', to: 'plan', label: 'round 4: pause mode, new risk', say: 'Round four. The holiday mode is added, and an honest new risk. Now it holds.' },
  ]"
/>

## Common pitfalls

::: warning Adjusting numbers until the warning disappears
It is tempting to write 30 instead of 15 new customers. Every change needs a reason that you would give a stranger.
:::

::: warning Perfection
A plan at 80% that three people criticise next week is better than one at 100% in the drawer.
:::

::: warning Forgetting the date
Every plan gets a version and a date. “Version 3, 14 March”. The next one is certain to come.
:::

## Quiz

<Quiz :questions="[
  { q: 'The builder says that you are short of money. What do you look at first?', options: ['A larger loan', 'Whether the model can manage with less', 'A nicer layout'], answer: 1, explain: 'Tempo saved €26,000 by changing three assumptions, each of them tested.' },
  { q: 'What does the simple calculation in the builder not know?', options: ['Your price', 'Your fixed costs', 'Seasons, taxes and late payments'], answer: 2, explain: 'That is why the monthly spreadsheet belongs in the appendix.' },
]" />

## 📝 Add to your plan

Today: the date, version 1, and one line at the end: *“What I am least sure about.”*

## Key takeaways

- Write **from the customer outwards**, the summary last.
- If money is missing: **first improve the model**, then finance it.
- **Attack** it yourself, before others do.
- Date it, **version** it, move on.
