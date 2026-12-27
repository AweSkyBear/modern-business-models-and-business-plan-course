# Lab: the 24-month cash forecast

> Goal: find the lowest point of your bank account while it is still only a line on a screen.

**Time:** about 60 minutes · **You need:** price, costs, and an honest guess of your first month

<CashLab />

## Step 1: a small workshop

The starting values show a smaller version of Spoke: one mechanic, €25,000 of starting money, €9,000 of equipment, 50 repairs in the first month, 6% more every month. When is the lowest point? How much of the
€25,000 is really needed?

::: details What you should see
Lowest balance **€6,900 in month 9**, so the plan needs about **€18,100**. In the end there is profit. But look at the dashed line: with 30% fewer sales the account is empty in month 8, and €31,300 would be needed.
:::

## Step 2: late payers

Set “Months until customers pay” to 1, then to 2. Profit stays the same. What happens to the account?

::: details What you should see
One month: lowest point €1,400. Two months: **empty in month 6**, although the business is exactly as profitable as before. That is the difference between profit and cash.
:::

## Step 3: what helps?

Set the delay back to 0. Try: price €72; growth 3% instead of 6%; equipment used, for €5,000. Which change makes the largest difference?

::: details Results
Price €72: need falls to €14,500. Growth 3%: the account is empty in month 14, although nothing “went wrong”. Used equipment: need falls by exactly €4,000. Growth is the most dangerous assumption, because it works invisibly every month.
:::

## Step 4: your numbers

Enter your own. Then adopt this sentence for your plan: *“In our plan the lowest balance is € ___ in month ___. With 30% fewer sales we need € ___. That is why we ask for / have available € ___.”*

## Exercises

### 1. The course provider

Start €8,000, one-off €2,000, fixed €1,500, course place €180, variable €30, 8 places in month 1, growth 5%. Does it last?

::: details Solution
Yes. The first month brings 8 × 150 − 1,500 = −€300. From month 6 it is above zero, and the account never falls below about €5,000. Now try 5 places instead of 8.
:::

### 2. The deposit

Go back to the workshop with a delay of 2 months. It takes 50% in advance from now on. How can you show that in the tool?

::: details Hint
The tool knows only one delay. Half immediately and half after two months corresponds on average to **one month**. The lowest point rises from −€4,200 to about +€1,400. One sentence in the contract, €5,600 difference.
:::

## What you practised

- Finding the **lowest point** and reading off the need.
- Seeing the difference between **profit and cash**.
- Planning with **30% less**.
