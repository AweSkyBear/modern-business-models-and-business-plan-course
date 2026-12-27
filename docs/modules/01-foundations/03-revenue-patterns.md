# The revenue pattern library

> After this lesson you know fourteen ways to be paid, whom they suit, and how to combine them.

## Why it matters

Beginners usually copy the payment model of their industry: designers charge by the hour, apps charge by the
month, bands sell tickets. Interesting businesses often come from moving a pattern to a place where
it was not used before. A gym is a subscription. So why not a repair shop? A camera shop rents out lenses. So why
not a craftsman’s tools?

## The library

| Pattern | The customer pays… | Works well when… | Main danger |
| --- | --- | --- | --- |
| **One-off sale** | once, to own it | the need is clear and finished | every month starts at zero |
| **Subscription** | regularly, for access | the value returns every week | cancellations |
| **Membership** | to belong | identity and community matter | the community falls asleep |
| **Usage** | per unit consumed | use differs a lot between customers | unpredictable bills |
| **Outcome** | per result | results can be measured and agreed | arguing about who caused it |
| **Freemium** | nothing, until they need more | serving free users is cheap | too good for free |
| **Hourly or daily** | for time | the task is unclear | you are punished for being fast |
| **Fixed price or package** | for a defined result | you have done it before | the scope grows |
| **Licence or royalty** | for the right to use | you own something reusable | giving away too many rights |
| **Commission** | a share of a transaction | you bring two sides together | they meet without you |
| **Advertising or sponsor** | (a third party pays) | you hold attention | needs a huge or very specific audience |
| **Rental** | for temporary use | things are expensive and rarely used | damage, idle stock |
| **Base plus refill** | little at first, then for refills | the refill is really needed | customers feel trapped |
| **Patronage** | to make it possible | people want the work to exist | tiring to ask, unstable |

## Four questions to choose

1. **How often does the value return?** Weekly value suits a subscription. A wedding does not.
2. **When does the customer feel the value?** Charge near that moment.
3. **What varies between customers?** If the largest gets 100 times the value of the smallest, one flat price is wrong for both.
4. **Who carries the risk?** Hourly rates put it on the customer, outcome pricing on you. Whoever carries the risk should be paid for it.

## Combining patterns

Most healthy businesses use two or three. Good combinations support each other:

- **Entry + core**: a €24 brush pack leads some people to a €360 workshop.
- **Steady + spiky**: memberships cover the rent, commissions bring the good months.
- **Work + asset**: a service teaches you what to build, then a template or tool sells the knowledge again.

Bad combinations fight each other. A paid app full of ads annoys the people who paid. A shop with
constant discounts teaches members that the full price is a mistake.

Start with **one**. Add the second when the first one runs without you thinking about it every day.

::: info 🎭 Three businesses
**Tempo**: subscription only. It considered a commission on lesson fees, but teachers said they would feel
taxed. **Mira**: five patterns, which is a lot for one person, but no single client can ruin her.
**Spoke**: one-off repairs plus a membership that fills the quiet winter.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Turning repairs into a membership"
  :actors="[
    { id: 'rider', label: 'Commuter', icon: '🚲' },
    { id: 'shop', label: 'Spoke', icon: '🔧' },
    { id: 'bank', label: 'Account', icon: '🏦' },
  ]"
  :steps="[
    { from: 'rider', to: 'shop', label: 'brakes fail in March', say: 'In spring everyone comes at once. The queue is three days long.' },
    { from: 'shop', to: 'bank', label: '65', kind: 'res', say: 'Each repair brings sixty-five euros, and then the relationship is over.' },
    { from: 'shop', to: 'bank', label: 'January: almost nothing', kind: 'error', say: 'In winter few people come, but rent and wages stay the same.' },
    { from: 'shop', to: 'rider', label: '15 a month, winter service', say: 'Spoke borrows a pattern from the gym. Members pay every month and get a full service in winter.' },
    { from: 'rider', to: 'bank', label: '15 x 120 members', kind: 'res', say: 'One hundred and twenty members bring eighteen hundred euros a month, in January too.' },
    { from: 'rider', to: 'shop', label: 'service in the quiet weeks', say: 'The included work happens when the mechanics would otherwise be waiting.' },
    { label: 'one pattern repairs the other', over: ['rider', 'bank'], say: 'The membership smooths the cash, fills empty hours, and brings people back in spring.' },
  ]"
/>

## Common pitfalls

::: warning A subscription for a one-time need
If customers reach their goal and leave, a subscription only creates bad feelings. Sell a package.
:::

::: warning Five patterns in the first year
Each pattern needs its own marketing, contract and habits. More streams can mean less income.
:::

::: warning Income from people who forgot
Some subscriptions live from customers who no longer use them. That income ends with the next bank
statement, and so does the reputation. Many countries now also require cancelling to be easy.
:::

## Quiz

<Quiz :questions="[
  { q: 'Customers use your service in wildly different amounts. Which pattern fits best?', options: ['One flat price', 'Usage-based pricing', 'Donations'], answer: 1, explain: 'A flat price is too expensive for small customers and a gift to the largest.' },
  { q: 'Who carries more risk with a fixed-price project?', options: ['The customer', 'The provider', 'Nobody'], answer: 1, explain: 'If it takes twice as long, you pay. That is why the scope must be clear and the price should include the risk.' },
  { q: 'What is the sign of a good combination of patterns?', options: ['One supports the other, for example steady income in quiet months', 'It uses as many as possible', 'All prices are the same'], answer: 0, explain: 'Spoke’s membership fills winter hours and smooths cash.' },
]" />

## 📝 Add to your plan

Name your **main** pattern and one you will **not** use, with a reason. Then pick one pattern
from a completely different industry and write one sentence about how it could work for you.

## Key takeaways

- There are about **fourteen patterns**. Your industry uses three of them out of habit.
- Choose by **frequency, moment, variation and risk**.
- **Start with one**, then add a second that supports it.
- The best ideas often come from **moving a pattern** to a new place.
