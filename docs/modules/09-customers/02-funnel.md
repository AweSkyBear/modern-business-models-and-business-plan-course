# Funnels: where people leak out

> After this lesson you can count your way from first contact to purchase, and repair the step that is worth it most.

## Why it matters

“We need more visitors.” Perhaps. But if 98 of 100 visitors leave because they cannot find the price, twice as many visitors will bring twice as many disappointed people. First count, then act.

## The five steps

| Step | Online | Shop | Commission |
| --- | --- | --- | --- |
| **Notice** | sees a post | walks past | hears your name |
| **Interest** | visits the page | comes in | writes to you |
| **Try** | trial, demo, sample | touches, asks | conversation, offer |
| **Buy** | pays | pays | signs, pays the deposit |
| **Come back** | stays, recommends | becomes a regular | orders again |

Tempo’s month: 3,000 teachers see something about it → 180 sign up (6%) → 72 really set it up (40%) → **15 buy** (21%). At €1,800 of cost, each customer costs €120.

## Where to begin?

Two rules:

1. **Repair from the back to the front.** An improvement near the purchase affects everyone who has already come so far, and costs nothing in advertising. Only pour in more at the top when it no longer runs out at the bottom.
2. **Look for the largest avoidable leak**, not the lowest percentage. That only 6% react to a post is normal. That 60% sign up and never begin is not.

For Tempo the leak is between signing up and setting up. If 60% instead of 40% manage it (import of the pupil list, a phone call on day 2), the result is 23 customers instead of 15, and one costs €79 instead of €120. No additional advertising.

## Finding out why

The numbers say *where*, people say *why*:

- Watch five people while they do it. Do not help. Bite your tongue.
- Ask those who bought: “What almost stopped you?”
- Ask those who left: “What were you missing?” One question, not a questionnaire.
- Read your own page aloud. Does it say in five seconds what it is, for whom, and what it costs?

Typical leaks: no price, too many options, unclear next step, no proof (reviews, examples, faces), slow answer. In services **speed** is often the cheapest advantage: whoever replies within an hour often wins before the others have read the enquiry.

## One change at a time

Change one thing, wait until you have enough cases, compare. With small numbers coincidence plays along: 3 of 40 or 5 of 40 is not yet a difference. Under a few hundred cases per version, conversations tell you more than A/B
tests.

::: info 🎭 Three businesses
**Tempo** repaired setting up. **Mira’s** leak was enquiries without a reply: she used to answer after four days. Now she has a template with three packages and answers the same day. Every second enquiry becomes an order instead of every fourth. **Spoke** put a price board
in the window, and people who had always walked past came in.
:::

## ▶ Walkthrough

<SequencePlayer
  title="The leak in the middle"
  :actors="[
    { id: 'ad', label: 'Notice', icon: '👀' },
    { id: 'sign', label: 'Sign up', icon: '✍️' },
    { id: 'set', label: 'Set up', icon: '⚙️' },
    { id: 'buy', label: 'Buy', icon: '💶' },
  ]"
  :steps="[
    { from: 'ad', to: 'sign', label: '3,000: 180 sign up', say: 'Three thousand teachers notice Tempo in a month. One hundred and eighty sign up.' },
    { from: 'sign', to: 'set', label: '180: only 72 begin', say: 'Only seventy-two really set it up. More than half disappear here.' },
    { from: 'set', to: 'buy', label: '72: 15 buy', say: 'Fifteen buy. Each one cost one hundred and twenty euros.' },
    { from: 'ad', to: 'sign', label: 'idea: double the advertising', kind: 'error', say: 'The first idea is twice the advertising. That would cost another eighteen hundred a month.' },
    { from: 'sign', to: 'sign', label: 'watch 5 teachers try', say: 'Instead they watch five teachers. All of them give up when they have to type in thirty pupils.' },
    { from: 'sign', to: 'set', label: 'photo of the list, we type it', say: 'So: send us a photo of your list, we will type it in. By hand, for now.' },
    { from: 'set', to: 'buy', label: '108 begin: 23 buy', say: 'Now one hundred and eight get started and twenty-three buy. The cost per customer falls to seventy-nine euros.' },
    { label: 'same tap, fewer holes', over: ['ad', 'buy'], say: 'Not one euro more in advertising. The leak was in the middle.' },
  ]"
/>

## Common pitfalls

::: warning Improving what is easy to measure
Clicks are easy to count, conversations are not. Yet the purchase usually depends on the conversation.
:::

::: warning Copying other people’s rates
“3% is good” depends on price, product and visitors. Compare yourself with yourself last month.
:::

::: warning Forgetting the last step
The funnel does not end with payment. The next purchase and the recommendation are the cheapest customers you will ever have.
:::

## Quiz

<Quiz :questions="[
  { q: '2,000 visitors, 5% enquire, 30% of them buy. How many customers?', options: ['100', '600', '30'], answer: 2, explain: '2,000 × 0.05 = 100 enquiries, × 0.3 = 30.' },
  { q: 'Where do you usually start with repairs?', options: ['At the top, with more advertising', 'With the logo', 'Near the purchase'], answer: 2, explain: 'Those people have already come a long way. Every improvement there affects them all.' },
  { q: '3 of 40 buy with the old text, 5 of 40 with the new one. What do you conclude?', options: ['The new one is 67% better', 'Nothing yet, the numbers are too small', 'The old one is better'], answer: 1, explain: 'Two people are coincidence. Talk to the 72 who did not buy.' },
]" />

## 📝 Add to your plan

Draw your funnel with numbers or guesses. Mark the largest avoidable leak and write down **one** change you will test in the next two weeks.

## Key takeaways

- **Count first**, then act.
- Repair **from the back to the front**, before more goes in at the top.
- Numbers say **where**, people say **why**.
- With small numbers: **conversations** instead of A/B tests.
