# A forecast you can defend

> After this lesson you can build a two-year forecast from a few drivers, and answer “how did you arrive at this?” for every line.

## Why it matters

Bad forecasts look like this: year 1 €50,000, year 2 €150,000, year 3 €500,000. Where from? “We expect strong growth.” Nobody believes it, not even the author. A good forecast is not exact.
It is **traceable**. You can change one assumption and see what happens.

## Drivers instead of results

Never write down turnover as a number. Calculate it from things you can influence or observe:

- **Online shop**: visitors × purchase rate × basket
- **Subscription**: customers last month × (1 − churn) + new ones, × price
- **Café**: seats × turns × days × fill × spend
- **Freelancer**: saleable days × share sold × daily rate
- **Artist**: per stream: pieces × price

Five to eight drivers are enough. Each gets **a source**: measured, compared with similar businesses, asked, or guessed.

## Three tables

You will meet these names in every bank conversation:

| Table | Question | In short |
| --- | --- | --- |
| **Profit and loss** | Are we earning? | income − costs in the period in which they belong |
| **Cash flow** | Can we pay? | money in − money out, when it really moves |
| **Balance sheet** | What do we own and owe? | a photograph on one day |

A small business needs the first two **monthly for the first year**, quarterly for the second. The balance sheet is usually the tax adviser’s job.

An example of the difference: you buy an oven for €6,000 in March and use it for five years. In the *cash flow* €6,000 is missing in March. In *profit and loss* it costs €100 every month for five years. That is called
depreciation.

## Costs: more certain than income

You can research most of them: get three offers for rent, insurance, equipment, accounting. Add up **everything**, including the small ones: bank, phone, software, travel, training, membership of the chamber, repairs. Then add 10–15%
for forgotten things. For employees, calculate the employer’s contributions as well: depending on the country often 20–40% on top of gross pay.

## Three scenarios

| | Sales | When | Question |
| --- | --- | --- | --- |
| **Plan** | your honest estimate | on time | is it worth it? |
| **Cautious** | −30% | three months later | does the money last? |
| **Good** | +20% | on time | can we deliver at all? |

You **finance** the cautious scenario and you **steer** by the plan. The good one shows where you would break: too few hands, too little stock.

New businesses are usually too optimistic about time and quantity. So first look at the cautious column, and only then at the others.

::: info 🎭 Three businesses
**Tempo** has eight drivers. The most sensitive one is new customers a month, so this line has its own test. **Mira** plans month by month, because
autumn brings half of her print sales. **Spoke** has a weather factor: 30% fewer repairs in December to February, balanced by members’ winter services.
:::

## ▶ Walkthrough

<SequencePlayer
  title="How did you arrive at this?"
  :actors="[
    { id: 'you', label: 'Founder', icon: '🙂' },
    { id: 'sheet', label: 'Table', icon: '📊' },
    { id: 'bank', label: 'Adviser', icon: '🏦' },
  ]"
  :steps="[
    { from: 'you', to: 'bank', label: 'year 2: 150,000', say: 'The first version contains one number: turnover of one hundred and fifty thousand in the second year.' },
    { from: 'bank', to: 'you', label: 'how did you arrive at this?', kind: 'error', say: 'The adviser asks the only question that matters.' },
    { from: 'you', to: 'sheet', label: 'visitors x rate x basket', say: 'The founder starts again, with drivers. Visitors, purchase rate, average basket.' },
    { from: 'you', to: 'sheet', label: 'source next to every line', say: 'Next to each stands where it comes from. Test in April, trade association, own estimate.' },
    { from: 'sheet', to: 'you', label: '96,000 in year 2', kind: 'res', say: 'The result is smaller. Ninety-six thousand.' },
    { from: 'bank', to: 'you', label: 'what if the rate is only 1.5%?', say: 'At the second meeting the adviser asks what happens at a lower purchase rate.' },
    { from: 'you', to: 'you', label: 'change one cell', say: 'He changes one cell. The money still lasts, but break-even comes five months later.' },
    { from: 'bank', to: 'you', label: 'now we can talk', kind: 'res', say: 'The number has become smaller and the trust larger.' },
  ]"
/>

## Common pitfalls

::: warning The hockey stick
Flat for a year, then steeply upwards, without a reason for the bend. If something changes in month 13, write down **what**.
:::

::: warning Decimal places
€127,483.17 in year three does not look exact, but naive. Round it.
:::

::: warning A table that no one updates
Compare plan and reality once a month: 30 minutes, three deviations, one decision. Only then does the forecast begin to be useful.
:::

## Quiz

<Quiz :questions="[
  { q: 'What makes a forecast credible?', options: ['Drivers with sources that can be changed', 'Many decimal places', 'Strong growth'], answer: 0, explain: 'It does not need to be right. It needs to be traceable.' },
  { q: 'You buy a machine for €6,000 with a life of five years. How does it appear in the cash flow?', options: ['€6,000 in the month of payment', '€100 a month', 'Not at all'], answer: 0, explain: 'The cash is gone at once. Only profit and loss spreads it.' },
  { q: 'Which scenario determines how much money you need?', options: ['The good one', 'The plan', 'The cautious one'], answer: 2, explain: 'If it lasts there, it lasts in the others too.' },
]" />

## 📝 Add to your plan

Write down your five to eight **drivers** with number and source. Then enter them in the [spreadsheet](/reference/templates) and save three versions: plan, cautious, good.

## Key takeaways

- Never enter turnover. **Calculate it from drivers.**
- Every number needs **a source**, even if it says “guessed”.
- **Profit and loss** for earning, **cash flow** for surviving.
- Finance the **cautious** scenario, steer by the plan.
