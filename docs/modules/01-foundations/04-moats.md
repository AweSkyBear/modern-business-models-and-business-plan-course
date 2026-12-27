# Moats: why customers stay and rivals struggle

> After this lesson you can tell which advantages last, and start building one that fits your size.

## Why it matters

If your idea works, someone will notice. A copy of a simple app can now be built in a weekend, and a
picture style can be imitated in seconds. So “we were first” and “ours has more features” protect
nothing for long. What remains when the product can be copied? That is your moat.

## Seven kinds of protection

| Moat | How it works | Realistic for a small business? |
| --- | --- | --- |
| **Network effects** | each user makes it better for others | rarely at first, possible in a small niche |
| **Switching costs** | leaving is work: data, habits, training | yes, if earned fairly |
| **Brand and trust** | people pay for certainty or meaning | yes, slowly |
| **Rights** | copyright, trademarks, patents, exclusive contracts | yes, central for creative work |
| **Unique resource** | a location, a skill, data nobody else has | yes, often the best one |
| **Scale** | large volume makes every unit cheaper | hardly ever |
| **Community** | customers know each other through you | yes, with patience |

Two things often called moats are not: being **cheaper** without a structural reason, and being
**first**. Both invite someone richer.

## Small moats are real moats

You don’t have to stop a giant. You have to be the obvious choice for a group the giant doesn’t care about.
A repair shop that knows 800 regular customers by name, an illustrator whose style publishers recognise
from across the room, an app that speaks exactly the language of music teachers: none of these impresses
an investor, and all of them can feed a family for twenty years.

Being narrow is itself protection. A competitor who wants everyone will not build the lesson invoice
that violin teachers in your country need.

## What AI changes

- **Weaker**: anything whose value was only the *production* of text, images, standard code or summaries.
- **Stronger**: trust, responsibility, taste, access to customers, physical presence, private data, and being the person who is liable when it goes wrong.
- **New question**: if a customer could make a rough version themselves in an hour, why would they still pay you? A good answer is a good moat. “They don’t know that they could” is not.

::: info 🎭 Three businesses
**Tempo**: after a year, a teacher’s pupils, prices and history live in the app (switching cost), and
associations recommend it (trust). **Mira**: rights to 400 pictures and a recognisable style. **Spoke**: location
and same-day speed. An online shop cannot repair your brakes before work.
:::

## Fair or trap?

Switching costs can be earned (“everything is here and works”) or forced (“you cannot export your
data”). Forced ones work until the day customers find a way out, and then they all leave together and
warn others. In the EU, rules such as the GDPR’s right to data portability also limit how far you can lock
people in. A simple test: would you explain the mechanism openly on your website?

## ▶ Walkthrough

<SequencePlayer
  title="A big rival copies Tempo"
  :actors="[
    { id: 'big', label: 'Big rival', icon: '🏢' },
    { id: 'tempo', label: 'Tempo', icon: '🎵' },
    { id: 'teach', label: 'Teachers', icon: '🎻' },
    { id: 'assoc', label: 'Association', icon: '🏛️' },
  ]"
  :steps="[
    { from: 'big', to: 'teach', label: 'free scheduling tool!', say: 'A large company adds free scheduling for everyone. Tempo is worried.' },
    { from: 'teach', to: 'big', label: 'nice, but no lesson invoices', kind: 'res', say: 'Teachers try it. It does not know lesson packages, holidays or sick notes.' },
    { from: 'teach', to: 'tempo', label: '3 years of pupils and prices', say: 'Their history is in Tempo, and moving it would cost an evening.' },
    { from: 'tempo', to: 'teach', label: 'here is an export button', say: 'Tempo lets anyone leave with all their data. Strangely, this makes people stay.' },
    { from: 'assoc', to: 'teach', label: 'we recommend Tempo', say: 'The association has tested it and mentions it in every newsletter.' },
    { from: 'big', to: 'tempo', label: 'they do not go deeper', kind: 'error', say: 'For the giant, music teachers are a rounding error. It never builds the details.' },
    { label: 'narrow, trusted, useful', over: ['tempo', 'assoc'], say: 'No single wall, but three low ones: habits, trust and detail. For a small firm that is enough.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="aoeal3ljnqw" title="What Are Network Effects? (Startup Mini-Series)" author="NFX" />

## Common pitfalls

::: warning “We have no competitors”
Then either nobody needs it or you have not looked. The strongest competitor is usually the
current habit: paper, a spreadsheet, a friend.
:::

::: warning Keeping the idea secret
Ideas are rarely stolen, because they look worthless until someone has proved them. Secrecy costs you the
conversations that would have improved the idea.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which is the weakest protection?', options: ['Trust of a professional association', 'Rights to 400 pictures', 'Being first with a feature'], answer: 2, explain: 'Features are copied quickly. Rights and trust are not.' },
  { q: 'What does an export button tell customers?', options: ['That the company is weak', 'That they should leave', 'That they stay because it is good, not because they are trapped'], answer: 2, explain: 'It lowers the fear of starting, and people trust those who do not lock the door.' },
  { q: 'AI makes standard text almost free to produce. Which part of a copywriter’s offer gains value?', options: ['Typing speed', 'Knowing the customer, judgement and responsibility for the result', 'Word count'], answer: 1, explain: 'Production gets cheap. Taste, trust and accountability do not.' },
]" />

## 📝 Add to your plan

Finish the sentence: *If a rival copied our product tomorrow, customers would still choose us because…*
If you have nothing yet, write which moat you will build in the first two years, and how.

## Key takeaways

- Products get copied. **Trust, rights, habits, location and community** last longer.
- For a small business a **narrow** focus is a moat.
- AI weakens pure production and strengthens **judgement and responsibility**.
- Earn switching costs, never force them.
