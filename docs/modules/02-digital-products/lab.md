# Lab: the subscription simulator

> Goal: feel how churn, price and marketing cost shape a subscription business over four years.

**Time:** about 40 minutes · **You need:** nothing. The simulator starts with Tempo’s first plan.

<SubscriptionLab />

## Step 1: read Tempo’s first plan

Look at the starting values. The unit economics are fine: 3.3 times the cost of winning a customer. Now look at the last figure. The
founders believed they needed €15,000. What does the simulator say?

::: details What you should see
About **€47,700**, and the first month that covers all costs is month 30. Good unit economics do not mean that the business
is cheap to start. Every new customer costs €120 today and brings it back over the following 7.5 months.
:::

## Step 2: one change at a time

Reset to the starting values after each try and note the cash needed and the first good month:

1. Price €24 instead of €19
2. Churn 2% instead of 4%
3. Cost to win a customer €60 instead of €120
4. Twice as many new customers

::: details Results
| Change | Cash needed | First month in the black |
| --- | --- | --- |
| None | €47,700 | 30 |
| Price €24 | €32,200 | 19 |
| Churn 2% | €39,500 | 22 |
| 30 new customers a month | €42,100 | 17 |

Try number 3 yourself. The higher price helps the wallet most, and it costs one afternoon to change.
:::

## Step 3: Tempo’s second plan

Set price €24, churn 3%, cost per customer €80. This is the plan you will meet again in the
[capstone](/modules/12-capstone/).

::: details What you should see
Cash needed **€21,300**, covered from month 14 on, ceiling 500. Same product, same 15 customers a month.
:::

## Step 4: your numbers

Enter your own guesses. If you do not sell a subscription, treat “cancel” as “do not come back next month”. For
a hairdresser or a café that works surprisingly well.

## Exercises

### 1. The gym

A studio has 300 members and loses 6% a month. How many new members does it need every month just to stay at 300?

::: details Solution
300 × 0.06 = 18 a month, or 216 a year. That is why gyms advertise all year and why January matters so much.
:::

### 2. Which is worth more?

You can either lower churn from 5% to 4%, or raise new customers from 20 to 24 a month. Compare the ceilings.

::: details Solution
20 ÷ 0.04 = 500. 24 ÷ 0.05 = 480. Nearly the same, but the lower churn also saves the cost of winning four extra customers
every single month.
:::

## What you practised

- Separating **good unit economics** from **enough cash**.
- Finding the lever that moves a plan most.
- Calculating a **ceiling** in your head.
