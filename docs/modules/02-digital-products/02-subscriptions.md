# Subscriptions, SaaS & the churn ceiling

> After this lesson you can calculate how large a subscription business can become, before it does.

## Why it matters

Tempo wins 15 new teachers every month. In the first year everything looks wonderful: 15, 30, 44, 57… In the
third year growth has almost stopped, although the team still wins 15 a month. Nothing broke. The
business met its ceiling, and the ceiling was visible on day one.

## Why everyone loves subscriptions

- Income is **predictable**, so you can plan and hire.
- You are paid for **keeping** a promise, not for making one.
- Small prices make starting easy.

And why they are hard: you must earn the customer **again every month**, and the income arrives slowly while
the costs come first.

## The vocabulary

| Term | Meaning | Tempo |
| --- | --- | --- |
| **MRR** | monthly recurring revenue | customers × €19 |
| **Contribution** | price minus the cost to serve | €19 − €3 = €16 |
| **Churn** | share of customers who cancel per month | 4% |
| **Lifetime** | 1 ÷ churn | 25 months |
| **LTV** | contribution × lifetime | €16 × 25 = **€400** |
| **CAC** | cost to win one customer | €120 |
| **LTV : CAC** | worth compared with cost | 3.3 |
| **Payback** | CAC ÷ contribution | 7.5 months |

A common rule of thumb asks for LTV : CAC of at least 3 and payback within 12 months. It is a rule of thumb, not
a law of nature. With little cash in the bank, **payback** matters more than LTV: LTV is a hope, payback is a date.

## The ceiling

Churn takes a *percentage*, new customers arrive as a *number*. So at some size the loss equals the gain:

> **Most customers you will ever have = new customers per month ÷ monthly churn**

For Tempo: 15 ÷ 0.04 = **375**. If churn falls to 2%, the ceiling is 750. The same effect as doubling
the marketing, usually for much less money.

Monthly churn also looks harmless. 4% a month means that about 39% of customers are gone after a year
(0.96 to the power of 12 is 0.61).

## Reducing churn

Look at *when* people leave:

- **In the first month**: they never reached the first success. Improve the start: help with the import, a phone call, a checklist.
- **After a payment**: often a failed card, not a decision. Automatic retries and a friendly message recover many of them.
- **After the job is done**: they needed it only for a while. Offer a pause or a cheaper resting plan.
- **When prices rise or use drops**: talk to them before the renewal.

**Yearly plans** help twice: you receive the cash early, and there is one decision a year instead of twelve. Two months free is a
usual offer.

::: info 🎭 Three businesses
**Tempo** offers a pause mode for the summer holidays, because teachers have no pupils in July. **Mira** tried
a “print of the month” subscription. After five months walls are full, so she changed it to four prints a
year. **Spoke’s** members leave when they move house, which nobody can prevent. So their ceiling depends
on the neighbourhood.
:::

## ▶ Walkthrough

<SequencePlayer
  title="The bathtub"
  :actors="[
    { id: 'mkt', label: 'Marketing', icon: '📣' },
    { id: 'tub', label: 'Customers', icon: '🛁' },
    { id: 'out', label: 'Cancelled', icon: '🚪' },
  ]"
  :steps="[
    { from: 'mkt', to: 'tub', label: '+15', say: 'Think of a bathtub. Every month fifteen new customers flow in.' },
    { from: 'tub', to: 'out', label: '-1 of 15', kind: 'event', say: 'In the second month only about one of them leaves. Growth looks fantastic.' },
    { from: 'mkt', to: 'tub', label: '+15 again', say: 'The tap stays the same, month after month.' },
    { from: 'tub', to: 'out', label: '-6 of 150', kind: 'event', say: 'At one hundred and fifty customers, six leave every month. Growth is slower.' },
    { from: 'tub', to: 'out', label: '-15 of 375', kind: 'event', say: 'At three hundred and seventy-five, fifteen leave. Exactly as many as arrive.' },
    { from: 'mkt', to: 'tub', label: 'more ads?', kind: 'error', say: 'The usual reaction is to open the tap further. It works, and it costs more every month, for ever.' },
    { from: 'tub', to: 'tub', label: 'or repair the drain', say: 'Halve the churn and the tub can hold twice as much with the same tap. Repair the drain first.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="fC_gLwyAvMo" title="How to Calculate Churn Rate | Subscriptions 101" author="Eric Andrews" />

## Common pitfalls

::: warning Celebrating new customers, hiding the lost ones
Always report both numbers in one line: +15, −6, total 159.
:::

::: warning A lifetime you have not lived yet
A three-month-old company cannot know that customers stay for 25 months. Until you have data, use 12 months at most.
:::

::: warning Making it hard to cancel
It costs trust, invites complaints and card disputes, and breaks consumer law in a growing number of places. One click
in, one click out.
:::

## Quiz

<Quiz :questions="[
  { q: 'You win 20 customers a month and 5% cancel each month. What is your ceiling?', options: ['240', '400', 'There is none'], answer: 1, explain: '20 ÷ 0.05 = 400. At that size 20 leave each month.' },
  { q: 'Which number matters most when you have little cash?', options: ['LTV', 'Number of followers', 'Payback time'], answer: 2, explain: 'LTV may be true in two years. Payback tells you when the money returns.' },
  { q: 'Many customers leave in their first month. What do you look at first?', options: ['The first hour of use', 'The advertising budget', 'The price list'], answer: 0, explain: 'They left before feeling the value. Better onboarding is usually the cheapest repair.' },
]" />

## 📝 Add to your plan

If you plan recurring income, write down: price, cost to serve, guessed churn, new customers per month,
and the **ceiling**. If the ceiling is lower than your break-even, you have found the first problem.

## Key takeaways

- Subscriptions pay you for **keeping** customers.
- **Ceiling = new per month ÷ churn.**
- **Repair the drain** before opening the tap.
- With little cash, watch **payback**, not LTV.
