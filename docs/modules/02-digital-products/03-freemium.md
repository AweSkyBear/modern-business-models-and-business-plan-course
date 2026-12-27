# Freemium, trials & open doors

> After this lesson you can decide what to give away, to whom, and what must stay paid.

## Why it matters

“Free” is the strongest word in marketing and the most expensive one in the budget. A note-taking app with
100,000 free users and 900 paying ones can be a good business or a slow death. The difference lies in two numbers most
people never calculate: what a free user costs, and what a free user brings.

## Four doors

| Door | What the customer gets | Fits when… |
| --- | --- | --- |
| **Freemium** | a useful small version for ever | serving is almost free and users bring other users |
| **Free trial** | everything, for 7–30 days | the value shows quickly |
| **Demo or guided start** | a person shows it | it is expensive or needs explaining |
| **Paid from day one, with refund** | everything, money-back promise | the value is obvious, support is costly |

There is also the **reverse trial**: everybody starts with the full version and drops to the free one after two weeks. People
notice what they are losing.

## Do the sum

Suppose 2% of free users upgrade to a €16 contribution per month, and a free user costs €0.10 a
month. For every 100 free users: €32 comes in, €9.80 goes out. Fine.

Now put an AI feature into the free version that costs €0.50 per user a month. €49 goes out, €32 comes in.
**Every new free user makes you poorer**, and going viral would ruin you.

Conversion rates of a few percent from free to paid are common for self-service products. Don’t plan with 20%.

## Where to draw the line

A good limit has three properties: it is **noticed at the moment of success**, it is **easy to understand**, and it leaves
the free version **useful**.

- *By volume*: up to 5 pupils free. Works well, because it grows with the customer’s own success.
- *By people*: alone free, teams pay. Works well for tools that spread inside companies.
- *By feature*: exports or automation cost money. Works if the feature is really advanced.
- *By time*: a trial.

Bad limits punish at the start: a watermark on the first result, a wall before the first success.

## What free can be instead

Free does not have to be your product. For most small businesses a separate free thing is better:

- a calculator, a template, a short course
- the first chapter, the first episode, a song
- an open studio day, a repair café on Saturday morning

It brings people in, costs little, and does not compete with what you sell.

::: info 🎭 Three businesses
**Tempo** chose a 30-day trial, no card needed, and not freemium: free teachers would need as much support as paying ones.
**Mira** posts drawing videos for free. They cost her two hours a week and are the only marketing she has. **Spoke** pumps
tyres and oils chains for free. It takes three minutes and people remember it for years.
:::

## ▶ Walkthrough

<SequencePlayer
  title="When free becomes expensive"
  :actors="[
    { id: 'users', label: 'Free users', icon: '👥' },
    { id: 'app', label: 'App', icon: '📱' },
    { id: 'ai', label: 'AI provider', icon: '🤖' },
    { id: 'bank', label: 'Account', icon: '🏦' },
  ]"
  :steps="[
    { from: 'users', to: 'app', label: 'sign up, free for ever', say: 'A small app offers a free version. Ten thousand people sign up.' },
    { from: 'app', to: 'bank', label: '2% upgrade: +3,200', kind: 'res', say: 'Two hundred of them pay and leave sixteen euros each per month.' },
    { from: 'app', to: 'ai', label: 'free AI summaries for all', say: 'The team adds AI summaries for everybody, because users love them.' },
    { from: 'ai', to: 'bank', label: '-5,000 a month', kind: 'error', say: 'The provider charges per use. Ten thousand people use it, and the bill is five thousand.' },
    { from: 'users', to: 'app', label: 'featured in the news: +20,000', kind: 'error', say: 'An article brings twenty thousand more free users. The founder is happy for one day.' },
    { from: 'app', to: 'app', label: 'limit: 5 summaries free', say: 'The repair is a limit at the moment of success. Five free summaries, then a paid plan.' },
    { from: 'users', to: 'bank', label: '3% now upgrade', kind: 'res', say: 'People have tried the value and know what they are buying. More of them pay, and the costs are under control.' },
  ]"
/>

## Common pitfalls

::: warning Free users vote, paying users pay
Feature requests from people who will never pay can lead you away from the ones who do. Note for every request who made it.
:::

::: warning Asking for a card, then hoping they forget
Trials that turn into payments without a clear reminder produce income in month one and refunds, disputes and bad
reviews in month two.
:::

::: warning Free work in creative jobs
“It will be good exposure” is not freemium. You serve one client, not thousands, and it costs you days. See
[Services](/modules/05-real-world/01-services).
:::

## Quiz

<Quiz :questions="[
  { q: 'When does freemium fit best?', options: ['When support is personal and slow', 'When an extra user costs almost nothing and brings others', 'When the product is a one-time purchase'], answer: 1, explain: 'Low cost and spreading are the two conditions. Without them, free users are only a cost.' },
  { q: '1% of free users pay, each leaving €10. What may a free user cost per month, roughly?', options: ['Up to €1', 'Less than €0.10', 'It does not matter'], answer: 1, explain: '100 free users bring €10, so each may cost at most 10 cents before anything else is paid.' },
  { q: 'Which is the best place for a limit?', options: ['At the moment the customer grows', 'Before the first result', 'Hidden in the terms'], answer: 0, explain: 'Someone with a sixth pupil has just had a success and a reason to pay.' },
]" />

## 📝 Add to your plan

Choose your door and say why. Then write what a free or trial user costs you per month, support time included.

## Key takeaways

- Free is a **marketing cost**. Calculate it.
- Freemium needs **near-zero cost** and users who **bring others**.
- Put the limit **after the first success**, where the customer grows.
- A separate small gift often beats a free version of the product.
