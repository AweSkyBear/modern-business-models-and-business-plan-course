# Marketplaces & the cold start

> After this lesson you can judge whether a marketplace idea can start, and how to fill the first side.

## Why it matters

“Airbnb for boats”, “Uber for dog walkers”: marketplace ideas are easy to have. Then the website opens. Boat
owners see no guests and leave. Guests see no boats and leave. An empty marketplace is worth nothing to
anyone, and a full one is nearly impossible to beat. Everything depends on the way from one to the other.

## When a marketplace makes sense

A marketplace is useful if it solves one of these for both sides:

- **Finding**: many small sellers, many small buyers, hard to discover each other
- **Trust**: strangers, high stakes, reviews and guarantees help
- **Handling**: payment, insurance, transport, contracts

If a phone book would be enough, a marketplace will not earn anything.

Check four conditions:

| Question | Good sign | Bad sign |
| --- | --- | --- |
| How many sellers? | many small ones | three large ones who don’t need you |
| How often do people buy? | several times a year | once in a lifetime |
| Do they need you a second time? | new partner each time | they keep the same cleaner for ten years |
| How large is one sale? | large enough for a fee | €8 |

The third question kills most service marketplaces. Once the customer has found a good piano teacher, both have a
reason to continue **without you**. That is called leakage.

## What you earn

The **take rate** is your share of each sale. It depends on how much work you take over. A classified-ads site
takes little or only a listing fee. A platform that brings the customer, handles the payment and carries the risk may
take 15–30%. If your share feels like a tax, people go around you. If it feels like a service, they stay.

> 400 sales a month × €60 × 12% = €2,880. Before payment fees, support and refunds. Small marketplaces need either
> high prices or many repeats.

## Starting cold

1. **Make it tiny.** Not “craftspeople in Europe”, but “ceramic courses in Ghent”. A small room fills quickly.
2. **Win the harder side first**, usually the good sellers. Visit them. Write their profiles for them.
3. **Be useful to one side alone.** Give the teachers a booking calendar they would use even without new pupils. The tool comes first, the network follows.
4. **Do it by hand.** Match people yourself with a spreadsheet and a telephone. You learn what the software must do.
5. **Create a date.** An online market that is open for one weekend a month feels full.

Only expand to the next city or category when the first one works without you pushing it.

::: info 🎭 Three businesses
**Tempo** is often asked to become a marketplace where parents find teachers. It has the harder side already, and a
useful tool. But a pupil stays with a teacher for years, so a commission would leak. The better idea: a flat fee per
new pupil. **Mira** sells on a print marketplace *and* in her own shop, and puts a card with her own address into
every parcel, where the marketplace’s rules allow it. **Spoke** is listed on a booking platform and gladly pays 12% for a
first visit, but offers the membership in the shop.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Filling an empty marketplace"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'sell', label: 'Potters', icon: '🏺' },
    { id: 'site', label: 'Website', icon: '🌐' },
    { id: 'buy', label: 'Guests', icon: '👥' },
  ]"
  :steps="[
    { from: 'buy', to: 'site', label: 'no courses here?', kind: 'error', say: 'The website for craft courses opens. Guests find nothing and never come back.' },
    { from: 'you', to: 'sell', label: 'visit 9 potters in one city', say: 'You close the website and visit nine potteries in a single city.' },
    { from: 'you', to: 'sell', label: 'free calendar and payments', say: 'You give them something useful at once: a booking calendar with online payment for their existing courses.' },
    { from: 'sell', to: 'site', label: '27 real dates', kind: 'res', say: 'Now the site shows twenty-seven real dates, because the potters use it for their own guests.' },
    { from: 'you', to: 'buy', label: 'one newsletter, one city', say: 'You advertise only in that city, with one local newsletter.' },
    { from: 'buy', to: 'sell', label: '60 bookings', kind: 'res', say: 'Sixty bookings in the first month. Both sides see that the other one is there.' },
    { from: 'sell', to: 'you', label: '12% on new guests only', kind: 'res', say: 'You take a share only from guests you brought. That feels fair, so nobody goes around you.' },
    { label: 'then the next city', over: ['you', 'buy'], say: 'Repeat the recipe elsewhere, after it works here without you pushing.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="TSnYO34b3TA" title="Andrew Chen | The Cold Start Problem: How to Start and Scale Network Effects | Talks at Google" author="Talks at Google" />

## Common pitfalls

::: warning Both sides, all countries, day one
Your marketing money spreads so thin that no visitor ever finds what they were looking for.
:::

::: warning Counting turnover as income
If €100,000 goes through your platform and you keep 10%, you have €10,000 of revenue. Investors and banks
will notice the difference.
:::

::: warning Underestimating responsibility
Platforms have duties: checking sellers, handling complaints, reporting income to tax offices, consumer rules. In the EU, for example, the Digital
Services Act and the DAC7 reporting rules apply, with relief for very small firms in some cases. Ask early.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which marketplace suffers most from leakage?', options: ['Weekly house cleaning', 'Used cameras', 'Holiday flats'], answer: 0, explain: 'The same two people meet every week. After the first time they no longer need the platform.' },
  { q: 'What is the best first step for a new marketplace?', options: ['Fill one small niche with good sellers', 'Advertise in five countries', 'Build the mobile app'], answer: 0, explain: 'A small full room beats a large empty hall.' },
  { q: '300 sales of €50 with a 10% take rate. What is your revenue?', options: ['€15,000', '€500', '€1,500'], answer: 2, explain: '300 × 50 = 15,000 passes through. Your part is 1,500, before costs.' },
]" />

## 📝 Add to your plan

If your idea connects two sides: name the harder side, the tiny first market, and what you offer that side on day one, when
nobody else is there. If it doesn’t: which existing marketplace could bring your first customers, and what does it charge?

## Key takeaways

- A marketplace must help with **finding, trust or handling**, repeatedly.
- **Leakage** kills markets where the same people meet again and again.
- Start **tiny**, win the **harder side**, be useful **before** the network exists.
- Your revenue is the **take**, not the turnover.
