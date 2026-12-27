# Open source, APIs & data products

> After this lesson you know how people earn with software that is free, and how to sell access or data.

## Why it matters

Much of the internet runs on software that nobody paid for. Some of its authors run healthy companies. Others maintain a
library used by millions in their free time and burn out. The code can be equally good. One of them had a model.

## Open source: free code, paid what?

Open source means that anyone may use, study, change and share the code. So you can’t sell the copies. You sell what is **around** them:

| Model | What is paid | Fits when |
| --- | --- | --- |
| **Hosting** | we run it for you | running it is annoying |
| **Open core** | extra functions for companies | firms need rights, logs, single sign-on |
| **Support and services** | help, guarantees, training | mistakes are expensive |
| **Dual licence** | a commercial licence | companies embed it in closed products |
| **Sponsorship and grants** | the work itself | the project is infrastructure for many |

What open source gives you in return: trust, free testing, contributors, and distribution without advertising. What it costs: anyone,
including a cloud giant, may offer the same software. Some companies have switched to more restrictive licences for that reason,
and angered their community. Decide on the licence **before** the first release, and take legal advice if the business depends on it.

## APIs: selling a function to other programs

An API sells one function to developers: sending messages, converting files, checking addresses, weather for farmers. Usually by usage, with a
free amount for trying. What developers want is unglamorous:

- Documentation with an example that works in five minutes
- Reliable operation, and an honest status page
- A price they can calculate in advance
- No surprises: old versions keep working for a long time

The advantage: once built in, an API is rarely replaced. The disadvantage: if you break, a hundred businesses break
with you. Plan for that responsibility.

## Data products

Data becomes a product when it is **collected with effort, kept current, and used in a decision**. Examples: rents per street, prices of
used machines, opening dates of festivals, crop diseases by region. Sold as a report, a subscription or an API.

Three tests:

1. **May you?** Personal data needs a legal basis, and scraping may break contracts, copyright or database rights.
2. **Is it hard to repeat?** What a rival or an AI assistant can collect in an evening has no price.
3. **Who loses money without it?** That is your customer.

## The same idea offline

Open source is older than software. A chef who publishes recipes fills the restaurant. A furniture designer who gives away plans sells
kits and workshops. The rule is the same: **give away what spreads, sell what is scarce**: time, certainty, the finished piece, the experience.

::: info 🎭 Three businesses
**Tempo** published its small tool for printing timetables as open source. Four schools use it, and two of them became
customers. **Mira** releases one drawing a month under a Creative Commons licence with attribution. It travels far, and her name travels
with it. **Spoke** publishes its repair guides. People who read them bring the difficult cases.
:::

## ▶ Walkthrough

<SequencePlayer
  title="From free library to paid service"
  :actors="[
    { id: 'dev', label: 'Author', icon: '🧑‍💻' },
    { id: 'comm', label: 'Community', icon: '👥' },
    { id: 'firm', label: 'Company', icon: '🏢' },
  ]"
  :steps="[
    { from: 'dev', to: 'comm', label: 'free library, open licence', say: 'A developer publishes a library that creates invoices as PDF files.' },
    { from: 'comm', to: 'dev', label: '40 bug reports, 6 fixes', kind: 'res', say: 'Thousands use it. They report mistakes, and some send repairs.' },
    { from: 'comm', to: 'dev', label: 'urgent!! please fix tonight', kind: 'error', say: 'Then it becomes a second job without pay. Companies write at midnight.' },
    { from: 'dev', to: 'dev', label: 'what is scarce here?', say: 'The code is free. What companies really lack is time and somebody who is responsible.' },
    { from: 'dev', to: 'firm', label: 'hosted version, 49 a month', say: 'The author offers a hosted version. No installation, legal updates included.' },
    { from: 'dev', to: 'firm', label: 'support contract, 3,000 a year', say: 'Larger firms can buy guaranteed answers within one working day.' },
    { from: 'firm', to: 'dev', label: '60 customers', kind: 'res', say: 'Sixty small customers and four contracts pay a full salary.' },
    { from: 'dev', to: 'comm', label: 'better free library', kind: 'res', say: 'The free version gets better too, because someone is now paid to look after it.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="c9SJAPxU5bs" title="How to Build an Open Source Business" author="a16z" />

## Common pitfalls

::: warning Hoping for donations
Donations rarely follow use. Ask companies for a contract, not for a coffee.
:::

::: warning Changing the licence later
You can, for new versions, if you own all the rights. The community may never forgive it. Decide early.
:::

::: warning Selling personal data
Even “anonymous” data can often be traced back to people. If your model depends on it, talk to a specialist before you collect
the first record.
:::

## Quiz

<Quiz :questions="[
  { q: 'What does an open source company sell?', options: ['Copies of the code', 'Secrets', 'Convenience, certainty or extra functions around the code'], answer: 2, explain: 'The code is free, so the paid part must be something scarce.' },
  { q: 'Which data product has the best chance?', options: ['A list of all capital cities', 'A copy of a public website', 'Weekly prices for used farm machines, collected from 60 dealers'], answer: 2, explain: 'It takes effort, must be kept current, and helps with an expensive decision.' },
  { q: 'What matters most to developers who choose an API?', options: ['A mascot', 'An example that works at once, and stability for years', 'Many colours'], answer: 1, explain: 'They build their own product on yours. Reliability is the product.' },
]" />

## 📝 Add to your plan

What could you give away that spreads, and what stays scarce? Write one of each. This works for restaurants as well as for software.

## Key takeaways

- **Give away what spreads, sell what is scarce.**
- Hosting, open core, support, dual licence, sponsorship: five ways to be paid for **free code**.
- An API is a **promise of reliability**.
- Data is a product if it is **laborious, current, legal and useful for a decision**.
