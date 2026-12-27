# Physical products & e-commerce

> After this lesson you can calculate what really remains of a product’s price, and choose a way to
> make and store it.

## Why it matters

“I buy it for €8 and sell it for €30. €22 profit!” This sentence has filled many garages. Between €8 and €30 stand
tax, packaging, shipping, payment, returns, breakage, storage and, above all, the advertisement that brought the customer. Often €22 becomes €2.

## The margin staircase

A cotton backpack at €60 in an online shop:

| Step | € | Left |
| --- | --- | --- |
| Price paid by the customer | 60.00 | 60.00 |
| VAT (20%, included) | −10.00 | 50.00 |
| Making and import | −15.00 | 35.00 |
| Packaging and shipping | −6.50 | 28.50 |
| Payment and shop fees | −2.00 | 26.50 |
| Returns and damage (8% of orders, about €16 each) | −1.30 | 25.20 |
| Advertising per order | −18.00 | **7.20** |

€7.20 for rent, wages and yourself. Notice the largest item: not making it, but **finding the buyer**. This is why repeat purchases are everything
in e-commerce. The second backpack, bag or repair kit needs no advertisement and leaves €25.

Rule of thumb: if the making costs more than a quarter to a third of the price without VAT, there is seldom enough left for shops, advertising and mistakes.

## Five ways to get a product

| Way | Start-up cost | Margin | Control | Suited to |
| --- | --- | --- | --- | --- |
| **Make it yourself** | low | time-limited | complete | craft, food, first series |
| **Have it made** | medium to high (minimum order) | good | good | proven demand |
| **Buy and resell** | medium | medium | low | curated shops |
| **Print on demand** | almost none | small | medium | testing designs |
| **Dropshipping** | almost none | very small | almost none | rarely a good business |

Dropshipping is advertised loudly, mostly by people who sell courses about it. You carry the responsibility for quality and delivery without
controlling either, and hundreds of others sell the same thing.

## Stock is money in boxes

500 backpacks at €15 are €7,500 that you cannot spend. If they sell slowly, you go bankrupt with a full
warehouse. So:

- **Pre-sell** the first series.
- Order **small and more expensive** first. A higher unit price is cheaper than 400 leftovers.
- One colour, two sizes. Every variant multiplies stock.
- Note per product: how many weeks will the stock last?

## Direct or through shops?

**Direct** (own website, market): full price, contact with the customer, but you pay for every visitor. **Through retail**: about half the
price, but larger quantities, and people can touch it. If you want both, plan the price for retail from the start:

> €8 to make → €20 wholesale → €40 plus VAT in the shop. If you start with €20 as your own retail price, no shop will ever be able to work with you.

::: warning Rules for things
Products need more paperwork than files: safety rules and CE marking for some categories, food law, labels, packaging registration, customs. In the EU
a responsible person and contact details are needed for most consumer goods, and online customers generally have 14 days to withdraw. Ask your chamber of commerce for
a list for *your* product.
:::

::: info 🎭 Three businesses
**Mira** switched from print on demand (€6 left) to a local printer with 50 prints per motif (€23 left), after she knew which five motifs sell. **Tempo** has nothing
physical, except for a printed practice diary for pupils: €9, pre-ordered by teachers in August. **Spoke** sells only parts it also fits. Everything else is
cheaper online, and the workshop does not try to compete.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Two backpacks, one customer"
  :actors="[
    { id: 'maker', label: 'Workshop', icon: '🧵' },
    { id: 'shop', label: 'Online shop', icon: '🛒' },
    { id: 'ad', label: 'Advertising', icon: '📣' },
    { id: 'cust', label: 'Customer', icon: '🎒' },
  ]"
  :steps="[
    { from: 'shop', to: 'ad', label: '18 per order', say: 'The shop pays an average of eighteen euros in advertising for every order.' },
    { from: 'cust', to: 'shop', label: 'backpack: 60', say: 'A customer buys a backpack for sixty euros, VAT included.' },
    { from: 'shop', to: 'maker', label: '15 plus 6.50 shipping', say: 'Making and shipping cost twenty-one fifty.' },
    { from: 'shop', to: 'shop', label: 'left: 7.20', say: 'After VAT, fees, returns and advertising seven euros twenty remain.' },
    { from: 'shop', to: 'cust', label: 'a card: free repair for life', say: 'In the parcel is a card. Repairs are free for life. This costs little, because few things break.' },
    { from: 'cust', to: 'shop', label: '8 months later: a gift', kind: 'res', say: 'Eight months later she orders one as a gift, straight from the shop.' },
    { from: 'shop', to: 'shop', label: 'left: 25.20', say: 'No advertising this time. Twenty-five twenty remain, three and a half times as much.' },
    { label: 'the second sale is the business', over: ['maker', 'cust'], say: 'The first one pays for the introduction. Plan what the second one will be.' },
  ]"
/>

## Common pitfalls

::: warning “Free shipping”
Someone pays for it. Include it in the price, or set a minimum order that makes a parcel worthwhile.
:::

::: warning Ordering 1,000 because it is cheaper
The unit price falls by €3, and the risk rises by €10,000.
:::

::: warning Forgetting VAT
In countries where consumer prices include VAT, €60 is €50 of income. Calculate from €50.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is often the largest cost in online shops?', options: ['The product', 'Winning the customer', 'The website'], answer: 1, explain: 'This is why the second purchase matters more than a cheaper supplier.' },
  { q: 'You want to sell through shops later. What must you do now?', options: ['Find a famous partner', 'Order more colours', 'Set a retail price that leaves room for wholesale at half of it'], answer: 2, explain: 'Prices are hard to raise after a year of selling directly for too little.' },
  { q: 'Your first series: 100 pieces at €19 or 1,000 at €14?', options: ['100, because you do not yet know whether it sells', '1,000, because the margin is better', 'Neither, always print on demand'], answer: 0, explain: '€1,900 at risk instead of €14,000. You buy knowledge first and margin later.' },
]" />

## 📝 Add to your plan

Draw the **margin staircase** for your main product, starting with the price without VAT. Then name the **second** thing the same
customer could buy. No physical product? Use the staircase for a ticket, a meal or a course.

## Key takeaways

- Price minus purchase is **not** profit. Walk down the whole staircase.
- **Winning the customer** is often the largest step.
- **Small series** first. Stock is money in boxes.
- Plan the **second purchase** before the first.
