# Cheap tests: evidence before building

> After this lesson you can turn your riskiest assumption into a test that costs little and has a
> clear result.

## Why it matters

Building is comfortable. You are busy, make progress and nobody contradicts you. Testing is uncomfortable, because the answer may be no. So most
people build first and test at the end, when a no costs most. Turn this round: **the most uncomfortable question first**.

## The riskiest assumption

Write down everything that must be true for your business. Rate every line: *How bad is it if this is wrong? How little do we know?* The line with the most of both comes first.

For Tempo:

| Assumption | If wrong | What we know | Order |
| --- | --- | --- | --- |
| Teachers will pay €19 a month | over | nothing | **1** |
| Associations will recommend us | expensive | a little | **2** |
| We can build the app | over | quite sure | 4 |
| Parents will pay by link | annoying | common elsewhere | 3 |

Technology people like to test number 4 first. It is the most fun and the least risky.

## The ladder of evidence

The more it costs the customer, the more you can believe it:

1. Words: “good idea”
2. Time: comes to a second conversation, fills in a form
3. Reputation: recommends you to someone else
4. Data: gives you access, sends a real file
5. **Money**: deposit, pre-order, signed letter
6. **Repetition**: pays a second time

Aim for level 4 or higher before you spend serious money.

## Tests that cost little

| Test | How | Tells you | Costs |
| --- | --- | --- | --- |
| **Landing page** | one page, one offer, one button, some visitors | whether the promise attracts | a day, €100 |
| **Pre-sale** | sell before it exists, with date and refund | whether they pay | a day |
| **By hand** (concierge) | you do personally what the product will do later | what is really needed | your time |
| **Wizard of Oz** | looks automatic, a person is behind it | whether people use it | a week |
| **Prototype** | clickable picture, cardboard, clay, one song | whether they understand it | 1–5 days |
| **Pop-up** | a stall, a rented corner, one evening | who comes, what they buy | €50–700 |
| **Pilot** | five customers, eight weeks, a reduced but real price | whether they stay | two months |

By-hand tests are underrated. Before Tempo had any software, the founders wrote invoices for four teachers by e-mail. In two weeks they learned more than in two months of programming.

**Stay fair**: do not take money for something you cannot deliver without a clear date and quick refunds, and tell pilot customers that they are pilot customers.

## Decide before you look

The most important sentence of any test is written **beforehand**:

> *We believe that [group] will do [action]. We will show [test] to [number] people by [date]. If at least [threshold] do it, we continue. Otherwise we change [what].*

Without a threshold every result is a success: “Only two people, but they were really enthusiastic!”

How high should it be? High enough to make the business work. If your plan needs 5% of visitors to sign up, 1% in the test is a no.

::: info 🎭 Three businesses
**Tempo**: page with a price, 600 visitors from two association newsletters, threshold 5%, result 9%. Then the paid pilot: 31 started, 22 stayed. **Mira** shows four sketches in
her studio letter. Only a motif with 15 pre-orders goes to print. **Spoke** began with a tent at the station: four Saturdays, 61 repairs. That was the best argument in
the conversation with the bank.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Eight weeks instead of a year"
  :actors="[
    { id: 'you', label: 'Founders', icon: '🙂' },
    { id: 'page', label: 'Test page', icon: '🌐' },
    { id: 'teach', label: 'Teachers', icon: '🎻' },
  ]"
  :steps="[
    { from: 'you', to: 'you', label: 'riskiest: will they pay?', say: 'What would end everything? If teachers do not want to pay. So this comes first.' },
    { from: 'you', to: 'page', label: 'offer, price, one button', say: 'One page with the promise, the price and one button. It took a day.' },
    { from: 'you', to: 'you', label: 'threshold: 5% of 600', say: 'Before anyone sees it, they write down that at least five percent must sign up.' },
    { from: 'teach', to: 'page', label: '54 sign up: 9%', kind: 'res', say: 'Fifty-four of six hundred do. Nine percent. A signal, but still only an e-mail address.' },
    { from: 'you', to: 'teach', label: 'pilot: pay now, by hand', say: 'Now it gets serious. A pilot at the real price, with invoices still written by hand.' },
    { from: 'teach', to: 'you', label: '31 pay', kind: 'res', say: 'Thirty-one teachers pay. That is the first real evidence.' },
    { from: 'teach', to: 'you', label: '9 stop again', kind: 'error', say: 'Nine of them stop. The founders call all nine and learn that setting up took too long.' },
    { from: 'teach', to: 'you', label: '22 stay', kind: 'res', say: 'Twenty-two stay and pay again. After eight weeks they know what to build, and for whom.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="xr2zFXblSRM" title="The Customer Development Process. 2 Minutes to See Why" author="steve blank" />

## Common pitfalls

::: warning Testing the easy part
If a test cannot change your mind, it is not a test but a pastime.
:::

::: warning The MVP that takes nine months
A minimum viable product is the smallest thing you can *learn* from. Often it is not a product at all.
:::

::: warning Moving the goalposts afterwards
If you lower the threshold after the result, you have learned something about yourself, and nothing about the market.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which is the strongest evidence?', options: ['1,000 likes', '6 people have paid a deposit', '40 people say they would buy'], answer: 1, explain: 'Money costs them something. Likes and words are free.' },
  { q: 'What should be decided before a test?', options: ['The colour of the button', 'The threshold for going on or changing', 'The name of the company'], answer: 1, explain: 'Otherwise you will interpret every result as a success.' },
  { q: 'What do you test first?', options: ['What would end the business if it were wrong and you know least about', 'What is the most fun', 'The technology'], answer: 0, explain: 'Large damage and little knowledge: that is where a test earns the most.' },
]" />

## 📝 Add to your plan

Write the test sentence for your riskiest assumption, with **number, date and threshold**. Carry it out before you begin module 09. The plan may
then say: “We tested…”.

## Key takeaways

- **The riskiest assumption first**, not the most enjoyable.
- Evidence grows with what it **costs the customer**: words < time < data < money < repetition.
- Do it **by hand** before you automate.
- Write down the **threshold before** the test.
