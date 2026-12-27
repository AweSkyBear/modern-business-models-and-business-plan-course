# The financial pages

> After this lesson you can present your numbers so that a sceptical reader checks them and nods.

## Why it matters

Experienced readers often start at the back. They look at the tables first, because that is where they see whether someone has understood their own business. They need three minutes. You should know what they look at.

## What belongs there

1. **Assumptions** (half a page): your drivers, with sources. The most important page of all.
2. **Need and sources** (one small table)
3. **Profit and loss**, year 1 monthly, years 2 and 3 as a total
4. **Cash flow**, monthly, with the lowest point highlighted
5. **Break-even** in units and in weeks
6. **Cautious scenario**: the same with 30% fewer sales, one table

## Need and sources

Both sides must be equal. Tempo’s second plan:

| We need | € | It comes from | € |
| --- | --- | --- | --- |
| Run-up to month 14 (founder pay, tools, marketing) | 21,300 | Own savings | 12,000 |
| Reserve and first loan payments (about 40%) | 8,700 | Bank loan | 18,000 |
| **Total** | **30,000** | **Total** | **30,000** |

A bank looks here first: what does the founder risk themselves? What is the reserve? Is there anything missing, for example the founder’s living costs?

## The line almost everyone forgets: repayments

The table above looks comfortable. But the €18,000 has to be paid back, and it isn’t in the €21,300. Put it in and Tempo’s account looks like this:

| Lowest balance | As planned | 30% fewer new customers |
| --- | --- | --- |
| Without repayments | €8,700 | €3,670 |
| €356 a month from month 1 | €3,642 | **−€3,476** |
| Only interest in year 1, then €431 | €6,436 | **−€1,205** |
| The same, plus fixed costs down to €1,500 from month 4 | | €12,739 |

So the reserve is *not* enough for the cautious case. The plan holds only together with the stop rule from the risk section. That is not embarrassing. It is exactly what a bank wants to see: **the weak point, and what you will do in which month**. Ask for a repayment-free first year. Many banks offer it to founders.

## The story of the two plans

Tempo’s first version was not wrong. It was *too expensive*:

| | Plan 1 | Plan 2 | What changed |
| --- | --- | --- | --- |
| Price | €19 | €24 | tested in the pilot |
| Cancellations a month | 4% | 3% | yearly plan, pause mode |
| Cost per new customer | €120 | €80 | associations instead of adverts |
| First month that covers all costs | 30 | 14 | |
| Money needed | €47,700 | €21,300 | |

Three moderate changes, each one tested, and less than half of the money. **That is what a business plan is for.** Not to prove that the first idea was right, but to find a version that works. Such a table is also
excellent in the conversation: it shows that you learn.

## Checks before you hand it in

- **Does the text match the table?** Price, customers, wages, dates.
- **Does the founder live on something?** Pay or another source, stated.
- **Do costs grow with sales?** 300% more parcels and the same packing hours?
- **Does VAT appear correctly?** Sales without VAT in profit and loss, but VAT payments in the cash flow.
- **Are repayments included?** They belong in the cash flow, but only the interest is a cost.
- **Is there seasonality?** Hardly any business has twelve equal months.
- **Is the balance ever negative**, even for one month?
- **Would a small mistake change everything?** Then say so.

## The numbers a reader calculates

- **Break-even as a share of capacity or market** (Spoke 49%, Tempo 5% of the reachable teachers)
- **Staff costs as a share of sales** (compare with your industry)
- **Own money as a share of the total** (Tempo 40%)
- **Can the loan rate be paid** in the cautious case?
- **Income per working hour of the founder**

Calculate them yourself and put them in. It is better if they find them than if they have to look for them.

::: info 🎭 Three businesses
**Mira** needs only two tables: income by stream and month, and costs. Under it one sentence: “No client accounts for more than 20% of my income.” **Spoke** puts the counts from the station beside the sales line. The adviser said it was the first
time that anyone had shown him a photo of parked bicycles.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Three minutes with the adviser"
  :actors="[
    { id: 'bank', label: 'Adviser', icon: '🏦' },
    { id: 'tab', label: 'Tables', icon: '📊' },
    { id: 'you', label: 'Founder', icon: '🙂' },
  ]"
  :steps="[
    { from: 'bank', to: 'tab', label: 'first look: lowest point', say: 'The adviser turns to the back. First look: how low does the account go?' },
    { from: 'tab', to: 'bank', label: 'month 13, reserve 8,700', kind: 'res', say: 'Lowest point in month thirteen, and eight thousand seven hundred still in reserve, before the loan payments.' },
    { from: 'bank', to: 'tab', label: 'second look: founder pay', say: 'Second look: do these people live on air? No, there is a wage, and a part-time job.' },
    { from: 'bank', to: 'tab', label: 'third look: why 15 a month?', say: 'Third look: why fifteen new customers? Next to it is a source.' },
    { from: 'tab', to: 'bank', label: 'own estimate, 2 talks so far', kind: 'res', say: 'It says: own estimate, based on two talks. Not proven, but honest.' },
    { from: 'bank', to: 'you', label: 'and if it is only 10?', say: 'He puts down the paper and asks what happens with only ten a month.' },
    { from: 'you', to: 'bank', label: 'then we cut costs in month 4', kind: 'res', say: 'The founder knows it. The money would run out, so from month four they would cut fixed costs to fifteen hundred. Then it holds.' },
    { label: 'the answer was ready', over: ['bank', 'you'], say: 'The numbers alone did not convince him. What did was that she knew what to do if they were wrong.' },
  ]"
/>

## Common pitfalls

::: warning Hiding the weak assumption
Mark it yourself. “We are least sure about this line, which is why we test it first.”
:::

::: warning Rounding up the wishes
You need €30,000 and write €50,000, “to be on the safe side”. The question “what for?” is then unpleasant.
:::

::: warning Not being able to explain your own table
If somebody else did the numbers, go through them until you can explain every line without help.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is the most important financial page?', options: ['Year 3', 'The assumptions with sources', 'The balance sheet'], answer: 1, explain: 'All others follow from it. Whoever believes it believes the rest.' },
  { q: 'A loan repayment of €300, of which €80 is interest. What appears in profit and loss?', options: ['€300', '€80', 'Nothing'], answer: 1, explain: 'Repaying is not a cost. But the full €300 leaves the account, so it is in the cash flow.' },
  { q: 'What did Tempo’s first plan achieve?', options: ['It showed what had to change before money was spent', 'Nothing, it was wrong', 'A loan'], answer: 0, explain: '€26,000 less need, found on paper.' },
]" />

## 📝 Add to your plan

Make the table **need and sources**. Both sides must be equal. Then write three sentences: lowest point, break-even, and what happens with 30% fewer sales.

## Key takeaways

- **Assumptions first**, with sources.
- Need = sources, and **a reserve** is in it.
- **Text and table** must say the same.
- Have the answer ready to: **“And if it’s only two thirds?”**
