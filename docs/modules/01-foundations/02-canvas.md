# Drawing it: Business Model Canvas & Lean Canvas

> After this lesson you can put any business on one page, and choose the right page for the job.

## Why it matters

Ask three founders of the same company to describe it and you often get three companies. A canvas
forces the whole model onto one sheet, where contradictions become visible: a luxury product sold in a
discount channel, or a subscription for something people need once in their life.

## The Business Model Canvas

Alexander Osterwalder and Yves Pigneur published it in *Business Model Generation* (2010). Nine boxes:

| Box | Question | Spoke’s answer |
| --- | --- | --- |
| **Customer segments** | For whom? | Daily commuters within 3 km |
| **Value proposition** | What gets better? | Your bike back the same day |
| **Channels** | How do they find and receive it? | The street, map apps, employers |
| **Customer relationships** | How do you win and keep them? | Membership, a text when it is ready |
| **Revenue streams** | Who pays what? | €65 per repair, €15 a month |
| **Key resources** | What must you have? | Two mechanics, the location |
| **Key activities** | What must you do well? | Repair on time, order parts |
| **Key partners** | Whom do you need? | Parts wholesaler, nearby firms |
| **Cost structure** | What does it cost? | €6,500 a month + €15 a job |

Read it from the right. Customers and value come first. The left side exists only to make the right side
possible.

## The Lean Canvas

Ash Maurya adapted the canvas for very young ideas. He swapped four boxes: **problem, solution, key metrics and
unfair advantage** replace partners, activities, resources and relationships. That fits when
your biggest question is not “how do we run it?” but “does anyone need it?”

| Use the… | when… |
| --- | --- |
| **Lean Canvas** | the idea is new, nothing is sold, the problem is unproven |
| **Business Model Canvas** | something sells already, or partners and operations matter (shops, festivals, manufacturing) |
| **One sentence** | you have 20 seconds: *We help [who] to [result] by [how], and they pay [what].* |

## How to fill it in, properly

1. **Fifteen minutes, by hand.** Speed stops you from decorating.
2. **One canvas per customer group.** Mira needs one for publishers and one for people who decorate a home.
3. **Concrete words.** Not “social media”, but “two posts a week, plus the teachers’ forum”.
4. **Mark every line** as *known* (you have evidence) or *guessed*. Most lines will be guesses. That is fine.
5. **Look for the arrows.** Does the channel reach the segment? Does the price fit the relationship? Does a key activity support the value?

The third step sounds small and does most of the work. A vague canvas is always consistent, because
nothing in it can be wrong.

::: info 🎭 Three businesses
**Tempo’s** first canvas said “musicians” as the segment. Broken into arrows it failed at once: professional
performers don’t give lessons, and hobby players don’t invoice. “Self-employed teachers with 15 to 50 pupils” is smaller and
suddenly has an address: teacher associations.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Finding the broken arrow"
  :actors="[
    { id: 'seg', label: 'Segment', icon: '👥' },
    { id: 'val', label: 'Value', icon: '🎁' },
    { id: 'chan', label: 'Channel', icon: '📣' },
    { id: 'rev', label: 'Revenue', icon: '💶' },
  ]"
  :steps="[
    { from: 'seg', to: 'val', label: 'commuters need it today', say: 'Start on the right. Commuters depend on the bicycle, so speed is worth money.' },
    { from: 'val', to: 'rev', label: '65 per repair', say: 'A same-day repair at sixty-five euros is cheaper than two days of taxis. This arrow holds.' },
    { from: 'val', to: 'chan', label: 'delivered on the street', say: 'The workshop is next to the station. Customers walk past twice a day.' },
    { from: 'chan', to: 'rev', label: 'idea: luxury bikes', kind: 'error', say: 'Now the owner wants to sell racing bikes for six thousand euros here as well.' },
    { from: 'seg', to: 'chan', label: 'commuters do not buy these', kind: 'error', say: 'The people walking past want a working bicycle by six, not a racing machine.' },
    { label: 'that is a second canvas', over: ['seg', 'rev'], say: 'Different customers, different value, different channel. It may be a good business, but it is another one.' },
    { from: 'seg', to: 'rev', label: 'commuters: membership', say: 'A yearly membership fits everything already on the page. That is the better next step.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="QoAOzMTLP5s" title="Business Model Canvas Explained" author="Strategyzer" />

<VideoEmbed id="7o8uYdUaFR4" title="Capture Your Business Model in 20 Minutes - Lean Canvas" author="Ash Maurya" />

## Common pitfalls

::: warning The canvas as wallpaper
Filled in once, framed, forgotten. Date it, and make a new one whenever a test changes your mind. The
row of old canvases is the story of what you learned.
:::

::: warning “Everyone” in the customer box
If your segment is everyone, your channel is everywhere and your budget is infinite.
:::

::: warning Confusing the canvas with proof
A canvas shows that an idea is *consistent*. Only customers can show that it is *true*.
:::

## Quiz

<Quiz :questions="[
  { q: 'You have an untested idea and no customers. Which canvas fits best?', options: ['Business Model Canvas, because it is older', 'Lean Canvas, because the problem itself is unproven', 'None, write the plan first'], answer: 1, explain: 'It gives space to the problem, the solution and the numbers that show whether it works.' },
  { q: 'What does a consistent canvas prove?', options: ['That customers will pay', 'That the market is large enough', 'Only that the parts fit together on paper'], answer: 2, explain: 'Consistency is needed but not sufficient. The proof comes from tests.' },
  { q: 'A business serves publishers and private buyers with different offers. What should it do?', options: ['Draw one canvas for each group', 'Mix them in one box', 'Drop the smaller group at once'], answer: 0, explain: 'Different customers usually need different value, channels and prices.' },
]" />

## 📝 Add to your plan

Fill in a canvas in the [lab](/modules/01-foundations/lab) and mark each line *known* or *guessed*. Copy
the one-sentence version into your plan.

## Key takeaways

- One page forces **choices** and shows contradictions.
- **Lean Canvas** for unproven ideas, **Business Model Canvas** for running businesses.
- Start on the **customer side**. One canvas per customer group.
- Mark guesses as guesses. They are your **test list**.
