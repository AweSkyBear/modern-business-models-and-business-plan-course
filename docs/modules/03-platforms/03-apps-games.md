# Apps, games & living inside a store

> After this lesson you can calculate what a store leaves you, choose a payment model for an app or
> game, and recognise manipulative design.

## Why it matters

An app store is a shopping centre: it has visitors, rules, rent, and one landlord. For many products it is the only
door. So the question is not whether you like the terms, but whether your model survives them.

## What stores take

Checked in December 2026. This area is moving fast because of court cases and EU law, so read the current terms before you decide.

| Store | Typical share |
| --- | --- |
| **Apple App Store** | 30% on digital goods, 15% for small developers in the Small Business Program. Different terms in the EU. In the US, links to outside payment are allowed, and the courts are still deciding which commission Apple may charge on them |
| **Google Play** | restructured in 2026 in the EU, UK and US: reported at 10% for the first $1 million a year and for subscriptions and 20–25% above that, plus about 5% if you use Google’s billing. Other countries follow later |
| **Steam** | 30% up to $10 million per game, 25% from there to $50 million, 20% above. $100 to submit a game |
| **Epic Games Store** | 0% on the first $1 million per product per year, then 12% |

Physical goods and real-world services sold through an app (a taxi, a pizza, a repair) are not subject to these store commissions.

**Do the sum from the back.** A game costs €14.99. In Europe VAT comes off first, say 20%: €12.49. Steam keeps 30%: €8.74 remains. Refunds
and a launch discount reduce it further. Many developers plan with roughly **half of the list price**.

## Payment models for apps and games

| Model | Fits | Example of a fair version |
| --- | --- | --- |
| **Premium** (pay once) | story games, tools with a clear use | free demo, one price, all included |
| **Premium + expansions** | games with loyal players | a large add-on a year later |
| **Free-to-play** | very large audiences, multiplayer | cosmetic items at open prices |
| **Subscription** | tools used weekly, content that grows | cancel in two taps |
| **Ads + removal** | small casual games | one payment removes all ads |

Free-to-play sounds easy and is the hardest. A few percent of players pay, so you need huge numbers, constant new content and a
team for data. For small studios a **finished game at an honest price** is usually the better plan.

## Before you build: is anyone waiting?

Thousands of games appear on Steam every year, and a large part of them earn very little. The market is visible in advance, though:

- Put up the store page months before release and count **wishlists**.
- Publish a **demo** and look at how long people play.
- Compare with ten similar games: price, number of reviews, release date.

If a demo does not attract anybody, two more years of work will not change that.

## Where persuasion becomes manipulation

Some games earn most of their money from a small number of people who spend far more than they want to. Typical
tools: artificial currencies that hide the price, countdowns, random boxes, punishment for missing a day. Random boxes are
restricted in some countries, and children’s protection is getting stricter. Ask yourself:

1. Does the player **know the price** in real money?
2. Would they still be **happy about the purchase tomorrow**?
3. Would you show your design **to their parents**?

::: info 🎭 Three businesses
**Tempo** sells its subscription on its own website and has a free companion app, after checking which links the store rules allow in each country.
**Mira** drew a small puzzle game with a developer: €6.99, no in-app purchases, 50:50 split after costs, **in writing**. **Spoke**
needs no app. It has a web page and a telephone.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Where 14.99 goes"
  :actors="[
    { id: 'player', label: 'Player', icon: '🎮' },
    { id: 'store', label: 'Store', icon: '🏬' },
    { id: 'state', label: 'Tax office', icon: '🏛️' },
    { id: 'dev', label: 'Studio', icon: '🧑‍💻' },
  ]"
  :steps="[
    { from: 'player', to: 'store', label: '14.99', say: 'A player in Europe buys a small game for fourteen ninety-nine.' },
    { from: 'store', to: 'state', label: 'VAT: -2.50', say: 'Value added tax comes off first. At twenty percent that is two fifty.' },
    { from: 'store', to: 'store', label: 'keeps 30%: 3.75', say: 'The store keeps thirty percent of the remaining twelve forty-nine.' },
    { from: 'store', to: 'dev', label: '8.74', kind: 'res', say: 'Eight seventy-four reaches the studio. Before its own taxes.' },
    { from: 'player', to: 'store', label: 'refund, 1 in 10', kind: 'error', say: 'About one buyer in ten returns the game in this example. On average, seven eighty-seven per sale is left.' },
    { from: 'dev', to: 'dev', label: '2 people x 18 months = 90,000', say: 'The game took two people a year and a half. Ninety thousand euros at modest pay.' },
    { label: '11,400 sales to break even', over: ['player', 'dev'], say: 'Ninety thousand divided by seven eighty-seven. Now compare that with ten similar games before you start.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="LnCOkQ-f8AQ" title="Monetization Design: The Dark Side of Gacha" author="GDC Festival of Gaming" />

## Common pitfalls

::: warning Planning with the list price
VAT, store share, refunds and discounts come first. Use half of the list price until you know better.
:::

::: warning Hoping the store will show you
Stores promote what already sells. Bring the first few hundred people yourself.
:::

::: warning Friends without a contract
Who owns the code, the music and the characters if someone leaves? Write it down before the first line of code. See
[Legal](/modules/10-operations/01-legal-tax).
:::

## Quiz

<Quiz :questions="[
  { q: 'A game costs €20 including 25% VAT, and the store takes 30%. What reaches you?', options: ['€14.00', '€11.20', '€15.00'], answer: 1, explain: '20 ÷ 1.25 = 16 without VAT, and 70% of that is 11.20.' },
  { q: 'Which model usually fits a two-person studio best?', options: ['Free-to-play with daily events', 'A finished game at a fixed price, with a demo', 'A game financed by banner ads'], answer: 1, explain: 'Free-to-play needs huge numbers and constant new content.' },
  { q: 'What is the best early sign that a game will sell?', options: ['Strangers add it to their wishlist and finish the demo', 'Friends like the idea', 'The trailer looks expensive'], answer: 0, explain: 'Those are actions by people who owe you nothing.' },
]" />

## 📝 Add to your plan

If you depend on a store: calculate what one sale leaves after VAT, share and refunds. Then write what you would do if the store changed its rules or removed you next month.

## Key takeaways

- Calculate **backwards from the list price**: VAT, share, refunds.
- Store terms are **changing**. Check them on the day you decide.
- Small teams: **finished product, honest price**, demo first.
- If the player would regret it tomorrow, **do not build it**.
