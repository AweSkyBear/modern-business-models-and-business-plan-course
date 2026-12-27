# Rental, repair, co-ops & social enterprise

> After this lesson you know four models that earn from use, care and common purpose, and when they are
> stronger than ordinary selling.

## Why it matters

A power drill is used for a few minutes in its entire life. A cargo bicycle costs €5,000 and is needed on Saturdays. People want the hole and
the shopping trip, not the thing. Whoever sells the *use* can earn from the same object many times, and suddenly has an interest in making it
last.

## Circular models

| Model | Example | Earns through | Needs |
| --- | --- | --- | --- |
| **Rental** | cargo bikes, costumes, tools | many uses of one object | high utilisation, robust things |
| **Repair** | shoes, phones, furniture | skill | spare parts, trust |
| **Resale** | second-hand children’s clothes | buying well, checking | logistics, quality control |
| **Product as a service** | light, tyres, washing machines per wash | long life | capital, maintenance |
| **Refill** | cleaning agents, cosmetics | repeat purchase | habit, containers |

The rental sum is simple and hard:

> A cargo bike costs €5,000, lasts five years, and needs €600 a year for care and insurance. That is €1,600 a year. At €25 a day it needs **64 rental days** before it earns anything.

That is realistic for a cargo bike, but not for a wedding tent used on eight weekends. The question is always the same: how many days a
year?

EU rules are pushing in this direction, with new duties for repair and longer-lasting products being introduced step by step. This creates demand for repairers and spare parts.

## Co-operatives

In a co-operative the members own the business, often with one vote each, no matter how much they put in. Members can be the workers, the
customers or the producers.

- **Producers**: winegrowers who share a cellar and a brand
- **Workers**: an agency or a taxi company owned by its staff
- **Consumers**: a village shop, a bookshop, an energy project
- **Artists**: a shared studio, a print workshop, a label

Strong when many small people need something none of them could afford alone. Weak when quick decisions are needed or nobody does the accounts. Many countries have
advisory associations that help with the founding.

## Social enterprise

A social enterprise solves a social problem and earns (at least part of) its money in the market. Two clean versions:

1. **The work is the purpose**: a café that trains people who find no job elsewhere.
2. **The profit is the purpose**: a normal business that funds something good.

Decide which one you are. In the first case training costs time and money, and the calculation must say who pays for that: customers, the state,
foundations. Goodwill brings a customer once. **Good coffee brings them back.**

Measure two things: money and effect. “31 trainees, 22 in work after a year” convinces a funder more than any brochure.

## Purpose as decoration?

Claims like “climate neutral” or “sustainable” need evidence. From **September 2026** EU rules restrict vague green claims in
consumer advertising. Say what is true and small: “We repaired 2,900 bicycles last year.”

::: info 🎭 Three businesses
**Spoke** rents two cargo bikes: 110 days a year each at €25. That is €2,750 per bike against €1,600 in cost. **Mira** is a member of a print co-operative
of 14 artists. Everyone pays €60 a month and may use a press which costs €30,000. **Tempo** gives the app free of charge to a social music school, and is
allowed to say so.
:::

## ▶ Walkthrough

<SequencePlayer
  title="One cargo bike, many families"
  :actors="[
    { id: 'spoke', label: 'Spoke', icon: '🔧' },
    { id: 'bike', label: 'Cargo bike', icon: '🚲' },
    { id: 'fam', label: 'Families', icon: '👨‍👩‍👧' },
    { id: 'city', label: 'City', icon: '🏛️' },
  ]"
  :steps="[
    { from: 'spoke', to: 'bike', label: 'buys for 5,000', say: 'Spoke buys a cargo bike for five thousand euros. With care and insurance it costs sixteen hundred a year.' },
    { from: 'fam', to: 'bike', label: '25 a day', say: 'Families rent it at the weekend, for twenty-five euros a day.' },
    { from: 'bike', to: 'spoke', label: 'only 40 days', kind: 'error', say: 'In the first year it is rented out on forty days. That is one thousand euros, too little.' },
    { from: 'spoke', to: 'fam', label: 'subscription: 2 Saturdays, 39', say: 'Spoke offers a subscription with two fixed Saturdays a month. Eight families share two bikes.' },
    { from: 'spoke', to: 'city', label: 'weekdays for your team?', say: 'On weekdays the city’s gardening team uses the bikes.' },
    { from: 'bike', to: 'spoke', label: 'now 110 days', kind: 'res', say: 'Now each bike is on the road for one hundred and ten days, and earns more than eleven hundred a year.' },
    { from: 'fam', to: 'spoke', label: 'and the repairs come too', kind: 'res', say: 'And the families bring their own bicycles for repair. The rental has become a channel.' },
  ]"
/>

## Common pitfalls

::: warning Too many things, too seldom used
Begin with one object that is booked out. Then buy a second.
:::

::: warning Purpose instead of quality
People forgive a social business one bad meal. Not two.
:::

::: warning Co-op without rules
Who decides, who does the accounts, what happens if someone leaves? Friends need these rules more than strangers do.
:::

## Quiz

<Quiz :questions="[
  { q: 'What decides whether rental works?', options: ['The purchase price', 'The colour', 'The number of days per year it is used'], answer: 2, explain: 'The yearly cost is spread over the days rented. Few days, high cost.' },
  { q: 'When does a co-operative fit especially well?', options: ['One person wants to decide quickly', 'An investor wants a quick exit', 'Many small members need something none could pay for alone'], answer: 2, explain: 'Shared cost, shared ownership, shared decisions.' },
  { q: 'A café trains people without work. What must the plan show?', options: ['That guests will come out of pity', 'Who pays for the additional training time', 'That profit is forbidden'], answer: 1, explain: 'Customers pay for good coffee. The training needs its own source of money.' },
]" />

## 📝 Add to your plan

Ask of your own business: could I **rent, repair, refill or share** instead of only selling? Write one idea and the number of uses at which it would pay.

## Key takeaways

- Sell the **use**, and durability becomes profit.
- Rental depends on **days used per year**.
- Co-operatives fit when many need **something large together**.
- Purpose needs **its own line in the budget**, and evidence.
