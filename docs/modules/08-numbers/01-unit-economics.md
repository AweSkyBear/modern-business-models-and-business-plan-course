# Unit economics: does one sale make sense?

> After this lesson you can tell from a single customer whether growth will save a business or finish it.

## Why it matters

A meal-kit company wins customers with a €60 voucher and advertising worth €40. A customer brings €8 per box and orders four times on average. That is €32 for €100. The company grows by 300%, is in all
the newspapers, and loses more money with every new customer. Growth is an amplifier. It amplifies whatever is there.

## Contribution

> **Contribution = price (without VAT) − everything that this one sale costs**

The test for each cost: *would it disappear if this sale did not happen?* Yes: variable (material, packaging, payment fee, commission, AI usage). No: fixed (rent, software, salary).

| | Price | Variable | Contribution | Margin |
| --- | --- | --- | --- | --- |
| Tempo, per month | €19 | €3 | €16 | 84% |
| Mira, print | €35 | €12 | €23 | 66% |
| Mira, licence | €400 | €0 | €400 | 100% |
| Spoke, repair | €65 | €15 | €50 | 77% |

## Lifetime value

How much does a customer bring over the entire relationship?

- **Subscription**: contribution ÷ churn. Tempo: 16 ÷ 0.04 = €400.
- **Repeat purchase**: contribution per purchase × purchases per year × years. A Spoke regular: 50 × 1.5 × 4 = €300.
- **One-time purchase**: simply the contribution. No repeat, no lifetime.

## The cost of winning a customer (CAC)

> **CAC = everything spent on marketing and sales ÷ new customers in the same period**

*Everything*: advertising, fairs, commission, tools, and **your own hours**. If you spend 40 hours on Instagram a month for four customers, each one cost ten hours. “We win customers for
free” usually means “we do not count our time”.

Two questions decide:

1. **Is it worth it?** LTV ÷ CAC: below 1 you lose, around 3 or more is considered healthy.
2. **When is it back?** Payback = CAC ÷ contribution per month.

## Making a bad unit good

In this order, because it corresponds to the usual effect: raise the price → increase repeat purchases → choose cheaper channels → lower variable costs. And there is a fifth way that is
often forgotten: **stop serving the customer group that never pays off**.

## In creative work

Here the unit is often *an hour*. Mira’s commission: €600 for 15 hours = €40. Her licence: €400 for 3 hours = €133. The CAC is hidden in the pre-talks, offers and unsuccessful applications. If only one in three offers is
accepted and each takes two hours, each order costs six hours before it begins.

::: info 🎭 Three businesses
**Tempo**: LTV €400, CAC €120, ratio 3.3, payback 7.5 months. Healthy, but slow to return. **Mira**: workshops bring only €47 an hour, but every second participant buys a print. So the
workshop also pays part of the marketing. **Spoke**: a customer from the street costs nothing, one from a leaflet €22, one via the booking platform €8.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Growth as an amplifier"
  :actors="[
    { id: 'firm', label: 'Meal-kit firm', icon: '🥕' },
    { id: 'ads', label: 'Marketing', icon: '📣' },
    { id: 'cust', label: 'Customer', icon: '🙂' },
  ]"
  :steps="[
    { from: 'firm', to: 'ads', label: '100 per new customer', say: 'A meal-kit company spends one hundred euros to win a customer. Voucher and advertising together.' },
    { from: 'cust', to: 'firm', label: '4 boxes x 8 = 32', kind: 'res', say: 'The customer orders four times and leaves eight euros each time. Thirty-two in total.' },
    { from: 'firm', to: 'ads', label: '10,000 customers: -680,000', kind: 'error', say: 'With ten thousand customers that is a loss of six hundred and eighty thousand. Congratulations on the growth.' },
    { from: 'firm', to: 'firm', label: 'stop and look at one customer', say: 'The new manager stops all advertising and looks at one single customer.' },
    { from: 'firm', to: 'cust', label: 'only families, subscription', say: 'She discovers that families order twenty times. Singles order twice.' },
    { from: 'firm', to: 'ads', label: 'family magazine: 55', say: 'From now on they advertise only in family magazines, without a voucher. Fifty-five euros per customer.' },
    { from: 'cust', to: 'firm', label: '20 boxes x 8 = 160', kind: 'res', say: 'Families bring one hundred and sixty euros. Almost three times the cost.' },
    { label: 'now growth helps', over: ['firm', 'cust'], say: 'The product is the same. Only now is it worth stepping on the accelerator.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="AMKgcBzK7cg" title="Unit Economics for Startups | eCommerce, Software &amp; Hardware" author="Eric Andrews" />

## Common pitfalls

::: warning Averages that hide two worlds
“On average nine orders” may mean that some order twenty times and most only twice. Always calculate by group and channel.
:::

::: warning Turnover instead of contribution
“A customer brings €900” is worthless without the costs. LTV always uses contribution.
:::

::: warning Lifetimes made of hope
With a young business, limit the lifetime to 12 months or to what you have actually observed.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which cost is variable?', options: ['Studio rent', 'Payment fee per sale', 'Accounting software'], answer: 1, explain: 'It arises only if a sale takes place.' },
  { q: 'Contribution €12 a month, churn 6%, CAC €90. What is the ratio?', options: ['7.5', '2.2', '0.8'], answer: 1, explain: 'LTV = 12 ÷ 0.06 = 200. 200 ÷ 90 = 2.2. Not bad, not yet comfortable. Payback is 7.5 months.' },
  { q: 'A business loses €5 per sale. What does doubling its sales do?', options: ['Doubles the loss', 'Halves the loss', 'Brings it into profit'], answer: 0, explain: '“We make it up in volume” is one of the oldest jokes in business.' },
]" />

## 📝 Add to your plan

Fill in for your most important offer: price without VAT, variable costs, contribution, purchases per customer, LTV, CAC (own hours included), ratio, payback. Write **guess** next to every guess.

## Key takeaways

- **Contribution** = price − what this sale costs. Everything begins here.
- **LTV ÷ CAC** says whether it is worth it, **payback** says when.
- Count **your hours** as a marketing cost.
- Growth **amplifies**. Repair the unit first.
