# Operations, suppliers & AI in a small team

> After this lesson you can describe your business so that someone else could run it for a week.

## Why it matters

Try this thought: you break your leg and are in hospital for two weeks. What happens to your business? If the answer is “everything stops”, then you don’t have an operations problem *some day*, but today. You just have not
broken your leg yet.

## From order to payment

Write down what happens from the enquiry to money in the account. For Spoke:

> booking → handover → check → parts → repair → test ride → text message → pick-up and payment → reminder after a year

For each step: **who, how long, with what, what goes wrong?** Then look for the **bottleneck**. The slowest step sets the speed of the whole. At Spoke it was not repairing but waiting for parts. A
€600 shelf with the 40 most common parts brought more than a third mechanic would have.

## Checklists

For everything you do more than five times, write a list: opening, packing, answering enquiries, publishing. It is not bureaucracy. It is what makes a holiday possible. Start with the task you like least. As soon as the list exists,
someone else can take it over.

## Do, automate, give away, leave

| | Important to the customer | Not important |
| --- | --- | --- |
| **You are especially good** | do it yourself | give away, even if it is fun |
| **Others are better** | partner or specialist | automate or **leave out** |

“Leave out” is the most underrated option. Ask of every regular task: what would happen if nobody did this for three months?

## AI as an assistant

What works well in small businesses today: first drafts (offers, product texts, answers), summaries, sorting enquiries and receipts, translations, simple evaluations, simple programs and formulas, preparing research.

What needs a person: promises to customers, prices, legal texts, anything about people, facts that will be published, and your own style, if that is what is being paid for.

Four house rules on one page:

1. **No personal or confidential data** in tools whose terms you have not read.
2. **A person reads it** before it goes out. The person who sends it is responsible.
3. **Facts and figures are checked** at the source.
4. **We tell customers** where it matters to them.

Calculate honestly: 30 minutes saved, 10 minutes checked, €20 a month for the tool. Good. But 30 minutes saved and 40 minutes repaired is not.

## Dependence

Which partner could stop you tomorrow? The only supplier, one platform, one payment provider, one employee with all the passwords. For each of them: **a plan B, tested once**. Export your customer list monthly. Accounts can
be blocked, even by mistake, and then it can take weeks.

## First employee

Calculate the full cost: gross pay plus the employer’s share, holiday, illness, equipment, your time for training. Then: how many additional sales does this need? Often a freelancer for ten hours a month, an apprentice or a
partner is the better first step. Hire for the bottleneck, not for the thing you would like to get rid of.

::: info 🎭 Three businesses
**Tempo**: AI writes draft replies to support questions, a person sends them. This halves the time and keeps the tone. **Mira**: a student packs parcels on Fridays, four hours, with a checklist. Mira draws in this time. That earns more than
packing. **Spoke**: a second supplier who is 4% more expensive, and has saved the season twice.
:::

## ▶ Walkthrough

<SequencePlayer
  title="The bottleneck"
  :actors="[
    { id: 'cust', label: 'Customer', icon: '🚲' },
    { id: 'desk', label: 'Reception', icon: '📋' },
    { id: 'mech', label: 'Mechanic', icon: '🔧' },
    { id: 'part', label: 'Parts', icon: '📦' },
  ]"
  :steps="[
    { from: 'cust', to: 'desk', label: 'when will it be ready?', say: 'At Spoke the customers wait five days. Everyone thinks a mechanic is missing.' },
    { from: 'desk', to: 'mech', label: 'repair: 1 hour', say: 'But the repair itself takes only one hour.' },
    { from: 'mech', to: 'part', label: 'brake cable missing: 3 days', kind: 'error', say: 'Then the bicycle stands around for three days, because a cable for four euros is missing.' },
    { label: 'the bottleneck is the shelf', over: ['mech', 'part'], say: 'The slowest step sets the speed. A third mechanic would only have waited as well.' },
    { from: 'desk', to: 'part', label: '40 common parts, 600', say: 'They buy the forty most frequently needed parts, for six hundred euros.' },
    { from: 'part', to: 'mech', label: 'already here', kind: 'res', say: 'Nine out of ten repairs no longer have to wait.' },
    { from: 'desk', to: 'cust', label: 'ready today by 6 pm', kind: 'res', say: 'Five days have become one. Now they can offer same-day service, and charge for it.' },
  ]"
/>

## Common pitfalls

::: warning Automating chaos
Something that is unclear by hand becomes unclear faster by machine. First the process, then the tool.
:::

::: warning Twelve subscriptions
Tools for €15 a month each quietly add up to €2,000 a year. Once every six months: cancel what was not used last month.
:::

::: warning Being indispensable
It feels good and is a risk. A business that cannot live without you cannot be sold, and cannot let you be ill.
:::

## Quiz

<Quiz :questions="[
  { q: 'Customers wait five days, the work takes one hour. What do you look for first?', options: ['A second mechanic', 'The step at which everything waits', 'Better advertising'], answer: 1, explain: 'More workers in front of a bottleneck only make the queue longer.' },
  { q: 'Which task should not go out without a human check?', options: ['A draft for the internal meeting', 'An offer with price and promises', 'Sorting photos'], answer: 1, explain: 'You are bound by what you promise, no matter who wrote it.' },
  { q: 'Your sales run entirely through one platform. What is the most sensible first measure?', options: ['Regularly secure customer contacts that you may use, and build a second path', 'Hope', 'Leave the platform today'], answer: 0, explain: 'Dependence is not a mistake, being unprepared is.' },
]" />

## 📝 Add to your plan

Write your path from order to payment in one line and mark the **bottleneck**. Name one task that you will leave out, one that you will hand over, and your most important dependence with its plan B.

## Key takeaways

- The **bottleneck** sets the pace. Look for it before you hire.
- **Checklists** make you replaceable, and that is freedom.
- AI writes **drafts**, people make **promises**.
- For every dependence a **plan B, tested once**.
