# Usage, credits & outcomes: pricing AI products

> After this lesson you can choose a pricing model for a product that costs money every time it is used.

## Why it matters

Classic software had a wonderful property: one more customer cost almost nothing. AI features break this.
Every answer, image or minute of audio has a price at the provider. A flat monthly fee with a few very busy customers can
turn a happy company into a charity for its heaviest users.

At the same time AI changes *what* is sold. Software used to be a tool for a person, so it was priced per person. When
the software does the job itself, “per seat” stops making sense: if one employee with AI does the work of five, the
provider sells fewer seats the better its product gets.

## Five ways to charge

| Model | Example | Customer likes | Watch out for |
| --- | --- | --- | --- |
| **Flat** | €19 a month, fair use | predictable | heavy users eat your margin |
| **Per seat** | €15 per person | familiar | punishes spreading, fits badly when AI replaces work |
| **Usage** | per minute, page, call | pays only for use | fear of the bill |
| **Credits** | 500 credits a month | one currency for many features | confusing, people hoard |
| **Outcome** | per solved request | pays for results | defining and measuring “solved” |

In practice **hybrids** win: a base price that includes a sensible amount, and a clear price for more. The base covers your fixed
costs, the extra protects the margin.

A much-discussed example of outcome pricing: Intercom charges **$0.99 per resolution** for its AI support agent Fin,
while continuing to sell seats for the people who use its help desk. The company has said that customers found the price
fair but worried about unpredictable bills, so it had to add limits and forecasts. That is the pattern to
remember: the closer the price is to the result, the more you must help customers to predict it.

## Know your cost per job

Before you set a price, measure ten typical jobs. For each: input, output, retries, storage, human checking.

> Example: a tool that writes product descriptions from photos. One product costs €0.04 for the AI, €0.01 for storage and
> one in twenty needs three minutes of human correction, about €1.50. Real cost per product: 0.04 + 0.01 + 1.50 ÷ 20 =
> **€0.125**. The AI is a third of it.

Three habits protect you:

1. **Limits** per customer and per day, from the first day.
2. **The smallest model that is good enough**, with a stronger one for hard cases.
3. **A monthly look at your ten most expensive customers.** Usually two of them cause half of the bill.

Prices for the same AI quality have fallen quickly in recent years, while people use much more of it. Do not build a plan that only works if
costs fall.

## What is your part?

If your product is a thin layer over somebody else’s model, customers will ask why they need you, and the
provider may offer the same next spring. Reasons that last: you know the industry’s data and rules, you are connected
to the tools where the work happens, you check the result and take responsibility, or customers simply reach you first.

::: info 🎭 Three businesses
**Tempo** added “write my end-of-term reports”. It costs €0.03 per report, so it is included, with a limit of 200 a month.
A creative studio uses AI for rough drafts, and sells the finished campaign at a **fixed price**. Faster work
then raises its own margin and not the client’s discount. **Spoke** uses an AI phone assistant for bookings. It pays per
minute and compares that with one missed repair: €50.
:::

## ▶ Walkthrough

<SequencePlayer
  title="One heavy user"
  :actors="[
    { id: 'light', label: 'Light user', icon: '🙂' },
    { id: 'heavy', label: 'Heavy user', icon: '🏭' },
    { id: 'app', label: 'Your app', icon: '🤖' },
    { id: 'api', label: 'AI provider', icon: '☁️' },
  ]"
  :steps="[
    { from: 'light', to: 'app', label: '20 a month', kind: 'res', say: 'You sell an AI transcription app for a flat twenty euros. A journalist uses three hours a month.' },
    { from: 'app', to: 'api', label: '3 hours: costs 1', say: 'Those three hours cost you one euro. A lovely margin.' },
    { from: 'heavy', to: 'app', label: '20 a month', kind: 'res', say: 'A call centre buys the same plan with one account.' },
    { from: 'app', to: 'api', label: '900 hours: costs 300', kind: 'error', say: 'It uploads nine hundred hours. You pay three hundred euros and receive twenty.' },
    { from: 'app', to: 'app', label: '20 hours included, then per hour', say: 'You change the plan. Twenty hours are included, and every further hour costs one euro.' },
    { from: 'heavy', to: 'app', label: '20 + 880', kind: 'res', say: 'The call centre now pays nine hundred. For them it is still cheap, because typing it by hand would cost thousands.' },
    { label: 'both are happy', over: ['light', 'heavy'], say: 'The journalist notices no change. The price now follows the value and the cost.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="TDVSP1ragTA" title="What Drives AI Costs? From Model Size to AI Agents" author="IBM Technology" />

## Common pitfalls

::: warning “Unlimited”
Somebody will test the word. Write “fair use” with a number, or do not promise it.
:::

::: warning Charging in units nobody understands
Customers do not think in tokens. Charge per page, report, minute or solved case.
:::

::: warning Outcome pricing without an agreed definition
Who decides that a case is solved? What if the customer returns the next day? Put the definition, the measurement and
the exceptions into the contract.
:::

## Quiz

<Quiz :questions="[
  { q: 'Why does per-seat pricing fit badly when AI does the work itself?', options: ['Seats are illegal for AI', 'It is too complicated', 'A better product needs fewer people, so you would earn less'], answer: 2, explain: 'Price by the work done or by the result, and your income grows with the value.' },
  { q: 'A job costs €0.05 in AI fees and 10% of jobs need €2 of human checking. What does one job cost?', options: ['€0.05', '€2.05', '€0.25'], answer: 2, explain: '0.05 + 0.10 × 2 = 0.25. The human part is often the larger one.' },
  { q: 'What do most successful hybrids combine?', options: ['Advertising and credits', 'A base price with an included amount, plus a price for more', 'A free version and a phone line'], answer: 1, explain: 'Customers can predict the bill, and you are safe from heavy use.' },
]" />

## 📝 Add to your plan

If your product uses AI or other paid services: write the **cost per job**, the unit you will charge for, and the limit
per customer. If it does not: which routine task in your business could AI take over, and what would you do with the hours?

## Key takeaways

- With AI, **every use costs money**. Measure cost per job, human checking included.
- **Hybrid** pricing (base + usage) is a safe start.
- The closer to the **outcome**, the more valuable, and the more careful the definition.
- Ask what remains **your part** if the AI is available to everyone.
