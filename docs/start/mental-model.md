# The business mental model

> After this lesson you can look at any business and ask the five questions that decide whether it lives.

## Why it matters

People argue for hours about logos, legal forms and which app to use. Meanwhile most new businesses
fail over something much simpler: nobody needed it, it could not be sold at a price above its cost, or
the money ran out before it worked. This page is the map. Every module of the course is one part of it.

## Five questions

| Question | In one word | Where we work on it |
| --- | --- | --- |
| Does someone want it badly enough? | **Desire** | Module 06 |
| Can we deliver it, well and repeatedly? | **Delivery** | Modules 05, 10 |
| Does each sale leave money over? | **Contribution** | Modules 07, 08 |
| Can we reach buyers for less than they are worth to us? | **Reach** | Module 09 |
| Does the money last until it works? | **Cash** | Module 08 |

A business needs five times yes. Four is not 80% of a business. A beautiful product that nobody can
find and a popular one that loses money on every sale end the same way.

## Model, plan, strategy: three different things

- A **business model** is the machine: who pays, for what, how it is delivered, why money is left over. It fits on one page.
- A **strategy** is the choice: which customers, which model, and what you will *not* do.
- A **business plan** is the argument: why this machine will work, what it costs to build, what could go wrong, and what you will do first. It has a reader.

The order matters. Many people start with the plan and discover on page 14 that there is no model.

## The loop

Real businesses do not go from idea to plan to success. They go round in a loop:

**guess → cheapest test → learn → change the model → guess again.**

The plan is a photograph of the loop at one moment. That is why a good plan does not pretend to know
the future. It says clearly what is known, what is assumed, and how the assumptions will be tested.

::: warning How many survive?
US government data gives a sober picture. Of the business establishments born there in March 1994, about 80%
were still open after one year and about 34% after ten. Later years look broadly similar. So most
new businesses do not last forever, but “90% fail in the first year”, a line you will hear often, is not what the data shows.
([source](/reference/sources))
:::

## ▶ Walkthrough

<SequencePlayer
  title="Once around the loop"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'test', label: 'Cheap test', icon: '🧪' },
    { id: 'cust', label: 'Customers', icon: '👥' },
    { id: 'plan', label: 'The plan', icon: '📄' },
  ]"
  :steps="[
    { from: 'you', to: 'you', label: 'guess: teachers need a diary', say: 'Every business starts as a guess. Write it down so that you can be wrong clearly.' },
    { from: 'you', to: 'test', label: 'one page, one week', say: 'Instead of building for six months, you make one web page and talk to fourteen teachers.' },
    { from: 'test', to: 'cust', label: 'would you pay for this?', say: 'The test asks for something that costs them a little: time, an address, or money.' },
    { from: 'cust', to: 'test', label: 'we have a diary', kind: 'error', say: 'The first answer is no. Teachers already have a diary.' },
    { from: 'cust', to: 'test', label: 'but chasing money is awful', kind: 'res', say: 'The second answer is worth gold. The real pain is unpaid lessons.' },
    { from: 'test', to: 'you', label: 'the model changes', kind: 'res', say: 'You change the offer from a timetable to getting paid. It cost you one week, not one year.' },
    { from: 'you', to: 'plan', label: 'write what you now know', say: 'Now the plan can say: we asked, we were wrong, and here is what we learned. Readers trust that.' },
    { label: 'then go round again', over: ['you', 'plan'], say: 'The next guess is the price. And so on, for as long as the business lives.' },
  ]"
/>

## 🌉 Digital, creative, physical: what really differs

| | Digital product | Creative work | Service or place |
| --- | --- | --- | --- |
| Cost of one more sale | close to zero (less so with AI) | zero for a licence, high for an original | high: time or material |
| Limit to growth | attention and trust | your time and your name | capacity: hours, chairs, rooms |
| Typical danger | nobody notices, or people leave | one client, unpaid work, lost rights | fixed costs in an empty month |
| Can borrow from the others | scarcity, craft, a human voice | subscriptions, reusable files | software, memberships, licensing |

The last row is the reason this course mixes them.

## Quiz

<Quiz :questions="[
  { q: 'A product is loved, easy to deliver and profitable per sale, but a customer costs more to win than they ever pay. What is missing?', options: ['Desire', 'Delivery', 'Reach'], answer: 2, explain: 'The product works. The path to the customer does not. Four yes answers are not enough.' },
  { q: 'What is a business model?', options: ['A forecast of sales for five years', 'The same as a business plan', 'The machine: who pays, for what, how it is delivered and why money is left'], answer: 2, explain: 'The model is the machine. The plan is the argument that it will work.' },
  { q: 'What should a good plan do with its assumptions?', options: ['Hide them, they look weak', 'Name them and say how they will be tested', 'Replace them with exact numbers'], answer: 1, explain: 'Every reader knows that you cannot see the future. Naming the assumptions shows that you know it too.' },
]" />

## 📝 Add to your plan

Answer the five questions for your idea with **yes**, **no** or **don’t know**. Be generous with “don’t
know”. Those are your first tests.

## Key takeaways

- A business needs **desire, delivery, contribution, reach and cash**. All five.
- **Model** = machine, **strategy** = choice, **plan** = argument.
- Work in a loop: guess, test cheaply, learn, change.
- Digital, creative and physical businesses fail differently and can **borrow from each other**.
