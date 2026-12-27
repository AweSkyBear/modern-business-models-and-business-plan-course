# Your toolkit & three example businesses

> After this page you have everything you need for the course, and you know the three businesses that
> will accompany you through it.

## What you need

- **A notebook or one document** called *My plan*. Every lesson gives you a line for it.
- **A spreadsheet**: LibreOffice, Excel, Google Sheets or Numbers. The course has a ready-made
  [financial model](/reference/templates).
- **Five people** who might be customers, and the courage to ask them questions. You need them from module 06.
- **An idea.** It doesn’t have to be good. If you have none, use the exercise below.

No paid tools, no accounts.

## No idea yet?

Take ten minutes and write three lists:

1. **Skills**: what do people ask you for help with?
2. **Annoyances**: what did you, your family or your colleagues complain about this week?
3. **Access**: which group of people do you know better than most, and can reach easily?

Now combine one item from each list. “I can program” + “lesson money is always late” + “my sister
teaches the violin and knows thirty teachers” is how our first example was born. The third list is the
one most people skip, and it is usually the most valuable: a modest idea for people you can reach beats
a brilliant idea for strangers.

## The three example businesses

They are invented, but their numbers are realistic and stay the same throughout the course, so you can
compare models and check every calculation.

### 🎵 Tempo: software

An app for self-employed music teachers: timetable, reminders, invoices.

| | |
| --- | --- |
| Price | €19 a month |
| Cost to serve one customer | €3 a month (payments, hosting, support) |
| Fixed costs | €2,400 a month, including modest pay for one founder |
| Cost to win a customer | €120 |
| Customers who cancel | 4% a month |

### 🎨 Studio Mira: creative work

Mira is an illustrator with five sources of income.

| Stream | Per year | Price | Direct cost | Hours each |
| --- | --- | --- | --- | --- |
| Commissions | 24 | €600 | €0 | 15 |
| Prints | 240 | €35 | €12 | 0.5 |
| Licences | 10 | €400 | €0 | 3 |
| Digital brush pack | 200 | €24 | €3 | 0.3 |
| Workshops | 10 | €360 | €80 | 6 |

Fixed costs: €6,000 a year. Another 500 hours a year go into email, accounts and posting.

### 🔧 Spoke: a place

A bicycle repair workshop near a railway station.

| | |
| --- | --- |
| Average repair | €65, of which €15 is parts |
| Capacity | 2 mechanics × 6 repairs × 22 days = 264 a month |
| Fixed costs | €6,500 a month: rent, one employee, the owner’s pay |
| Membership | €15 a month, includes a winter service |

::: tip Use your own currency
The labs let you switch the currency symbol. The numbers are examples, so nothing is converted.
:::

## Watch the three make money

<SequencePlayer
  title="Same day, three kinds of income"
  :actors="[
    { id: 'cust', label: 'Customers', icon: '🙂' },
    { id: 'tempo', label: 'Tempo', icon: '🎵' },
    { id: 'mira', label: 'Studio Mira', icon: '🎨' },
    { id: 'spoke', label: 'Spoke', icon: '🔧' },
  ]"
  :steps="[
    { from: 'cust', to: 'tempo', label: '19 a month, automatic', kind: 'res', say: 'It is the first of the month. Tempo earns while everybody sleeps, because the subscriptions renew.' },
    { from: 'cust', to: 'mira', label: '400 for a licence', kind: 'res', say: 'A publisher pays Mira to use a picture she drew two years ago. She still owns it.' },
    { from: 'cust', to: 'spoke', label: '65 for a repair', kind: 'res', say: 'Spoke earns only when a mechanic has a bicycle on the stand.' },
    { from: 'cust', to: 'tempo', label: 'cancel', kind: 'error', say: 'A teacher stops working and cancels. Tempo has to win a new customer just to stay where it is.' },
    { from: 'cust', to: 'mira', label: 'no commission this month', kind: 'error', say: 'Mira has no new commission. Prints and brushes carry her through.' },
    { from: 'cust', to: 'spoke', label: 'rain: empty stand', kind: 'error', say: 'It rains and nobody comes. That empty hour can never be sold again.' },
    { label: 'three models, three worries', over: ['tempo', 'spoke'], say: 'Tempo worries about cancellations, Mira about depending on one client, Spoke about empty hours. The model decides what keeps you awake.' },
  ]"
/>

## Now you

Write one line about your own business: *I want to sell ___ to ___, who today ___.* It may change ten
times. Next, the map that everything else hangs on: [the business mental model](/start/mental-model).
