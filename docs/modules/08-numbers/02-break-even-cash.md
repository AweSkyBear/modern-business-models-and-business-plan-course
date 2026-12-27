# Start-up costs, break-even & cash

> After this lesson you know your three important points: when a month pays for itself, when the money runs lowest, and when it is all back.

## Why it matters

Profitable companies go bankrupt. That sounds absurd until you have experienced it: the big order is delivered, the invoice is written, the suppliers want money now, and the customer pays in 60 days.
Profit is an opinion of your accounts. **Cash is whether the card works on Friday.**

## What it costs to begin

Three pots:

1. **One-off costs**: equipment, deposit, renovation, founding, website, first stock, permits
2. **The run-up**: fixed costs and your living expenses until a month carries itself
3. **Reserve**: at least 20–30% on top, because something always happens

Beginners calculate pot 1 carefully and forget pot 2, although it is usually larger. And they forget themselves: what do you need per month to live? Rent, food, insurance, taxes. This
amount belongs in the plan.

## Point 1: the month that pays for itself

> **Break-even = fixed costs per month ÷ contribution per sale**

| | Fixed | Contribution | Break-even |
| --- | --- | --- | --- |
| Tempo | €2,400 | €16 | 150 customers |
| Spoke | €6,500 | €50 | 130 repairs |

Watch out: in growing businesses **winning customers** is an additional cost. Tempo spends 15 × €120 = €1,800 a month on it. To cover *everything* it needs (2,400 + 1,800) ÷ 16 = 263 customers.

## Point 2: the lowest point

Until break-even you lose money every month, and all these losses add up. The curve of your bank balance goes down, turns and comes back up. Its deepest point is
**the money you really need**. The usual name is “valley of death”, which is a little dramatic. With enough water it is just a valley.

## Point 3: everything back

Only when the curve is back at its starting level has your investment been recovered. For a small local business two to four years are common. If the lease ends before that, you have a problem.

## Cash tricks that are not tricks

What delays money, and what speeds it up:

| Slower | Faster |
| --- | --- |
| Customer pays after 60 days | 50% deposit, invoice on the day of delivery |
| Large stock | small orders, pre-orders |
| Buying equipment | renting, second-hand, sharing |
| Paying suppliers at once | agreeing 30 days |
| Monthly payment | yearly payment with a small advantage |
| VAT in the same account | **VAT straight into a second account. It is not yours** |

A **deposit** is the best loan in the world: no interest, no bank, no shares given away.

::: info 🎭 Three businesses
**Tempo** looks healthy and needs €47,700 with its first plan (you calculated it in [module 02](/modules/02-digital-products/lab)). **Mira** has hardly any start-up costs, but the income of a year arrives in October to
December. She pays herself a fixed amount every month and lets the rest rest. **Spoke**: €9,000 for equipment and deposit, then a run-up of several months until enough people know it.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Full order book, empty account"
  :actors="[
    { id: 'sup', label: 'Supplier', icon: '🚚' },
    { id: 'you', label: 'Joiner', icon: '🪑' },
    { id: 'cust', label: 'Hotel', icon: '🏢' },
    { id: 'bank', label: 'Account', icon: '🏦' },
  ]"
  :steps="[
    { from: 'cust', to: 'you', label: '40 tables: 24,000', say: 'A joiner receives her largest order. Forty tables for a hotel, twenty-four thousand euros.' },
    { from: 'you', to: 'sup', label: 'wood: -9,000 at once', say: 'The wood costs nine thousand, payable immediately.' },
    { from: 'you', to: 'you', label: '2 months wages: -8,000', say: 'Two months of wages for herself and a helper: eight thousand.' },
    { from: 'you', to: 'cust', label: 'delivered, invoice sent', say: 'She delivers on time and writes the invoice.' },
    { from: 'cust', to: 'you', label: 'we pay after 60 days', kind: 'error', say: 'The hotel pays after sixty days. This was in the order.' },
    { from: 'bank', to: 'you', label: '-17,000 before the first euro', kind: 'error', say: 'Seventeen thousand euros have gone out and nothing has come in. She had twelve thousand in the account.' },
    { from: 'you', to: 'you', label: 'next time: 40% before start', say: 'The bank helps once. Next time she asks for forty percent in advance and twenty on delivery.' },
    { from: 'cust', to: 'you', label: 'of course', kind: 'res', say: 'The hotel agrees without discussion. It had only never been asked.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="lkEtgnhsV04" title="Cash Flow vs. Profit: What’s the Difference? | Business: Explained" author="HBS Online" />

## Common pitfalls

::: warning Planning without your own pay
“I will not take anything in the first year.” Then what will you eat? If someone else pays (partner, savings), write it down as what it is: an investment.
:::

::: warning Treating the lowest point as the budget
If the curve reaches exactly zero, one late customer is enough. Add a reserve.
:::

::: warning Spending the tax
VAT and income tax come later, and all at once. Open a second account on the first day.
:::

## Quiz

<Quiz :questions="[
  { q: 'Fixed costs €3,600, contribution €24. Break-even?', options: ['100', '86', '150'], answer: 2, explain: '3,600 ÷ 24 = 150 sales a month.' },
  { q: 'What shows how much money you need?', options: ['The one-off costs', 'The profit in the third year', 'The lowest point of the cash curve, plus a reserve'], answer: 2, explain: 'It contains one-off costs and all losses until the turning point.' },
  { q: 'What improves cash without a single additional sale?', options: ['A larger warehouse', 'Taking a deposit', 'More followers'], answer: 1, explain: 'The same money arrives earlier. That is often all that is missing.' },
]" />

## 📝 Add to your plan

List your three pots with amounts, including your own living costs. Calculate break-even. Then use the [lab](/modules/08-numbers/lab) to find your lowest point.

## Key takeaways

- Three pots: **one-off, run-up, reserve**.
- Three points: **month pays for itself, lowest point, everything back**.
- The **lowest point** plus reserve is what you need.
- **Deposits**, quick invoices and a **tax account** are worth more than a clever loan.
