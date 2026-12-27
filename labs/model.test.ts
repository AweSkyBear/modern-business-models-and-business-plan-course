import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as m from './model.ts'
import { plan } from '../docs/.vitepress/theme/components/labs/tempo-plan.ts'

const near = (a: number, b: number, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`)

// The course's three example businesses. If a number here changes, the lessons that quote it must change too.
test('Tempo: 150 customers to break even, LTV 400, ratio 3.3, payback 7.5 months', () => {
  assert.equal(m.breakEven(19, 3, 2400), 150)
  const u = m.unitEconomics({ price: 19, variable: 3, churn: 0.04, cac: 120 })
  near(u.lifetime, 25); near(u.ltv, 400); near(u.ratio, 3.333, 0.001); near(u.payback, 7.5)
})
test('Tempo: growth flattens at new customers divided by churn', () => {
  const s = m.subscription({ start: 0, added: 15, churn: 0.04, price: 19, variable: 3, fixed: 2400, cac: 120, months: 600 })
  near(s.ceiling, 375); near(s.customers.at(-1)!, 375, 0.01)
})
test('Mira: five streams, commissions are the largest', () => {
  const r = m.incomeMix([
    { name: 'Commissions', units: 24, price: 600, cost: 0, hours: 15 },
    { name: 'Prints', units: 240, price: 35, cost: 12, hours: 0.5 },
    { name: 'Licences', units: 10, price: 400, cost: 0, hours: 3 },
    { name: 'Brush pack', units: 200, price: 24, cost: 3, hours: 0.3 },
    { name: 'Workshops', units: 10, price: 360, cost: 80, hours: 6 },
  ], 6000, 500)
  near(r.income, 30920); near(r.profit, 24920); near(r.hours, 1130); near(r.topShare, 14400 / 30920)
  near(r.rows[0].perHour, 40); near(r.rows[3].perHour, 70)
})
test('Spoke: 130 repairs a month, 49% of capacity', () => {
  const c = m.capacity({ units: 2, perDay: 6, days: 22, fill: 0.75, price: 65, variable: 15, fixed: 6500 })
  assert.equal(c.max, 264); assert.equal(c.need, 130); near(c.needFill, 0.4924, 0.001); near(c.profit, 3400)
})

test('a sale that earns nothing never breaks even', () => {
  assert.equal(m.breakEven(10, 10, 100), Infinity)
  assert.equal(m.breakEven(10, 0, 100), 10)
})
test('best price maximises profit over every price', () => {
  const max = [5, 10, 12, 15, 15, 20, 20, 25, 30, 40]
  const best = m.bestPrice(max, 3)
  for (let p = 0; p <= 50; p++) assert.ok(m.buyers(max, p) * (p - 3) <= best.profit)
})
test('payment delay moves cash, never profit', () => {
  const i = { start: 20000, setup: 5000, fixed: 2000, price: 100, variable: 40, sales: 40, growth: 0, delay: 0, months: 24 }
  const now = m.cashForecast(i), late = m.cashForecast({ ...i, delay: 2 })
  assert.equal(now.profit, late.profit)
  near(now.balance.at(-1)! - late.balance.at(-1)!, 2 * 40 * 100)
  near(now.balance.at(-1)!, 20000 + now.profit)
})
test('audience, funnel and market multiply through', () => {
  assert.deepEqual(m.funnel(1000, [0.1, 0.5]), [1000, 100, 50])
  const r = m.market({ people: 100000, fit: 0.4, reach: 0.25, adopt: 0.05, yearly: 228 })
  near(r.customers, 500); near(r.revenue, 114000)
  const a = m.audienceModels({ visitors: 20000, pages: 2, rpm: 5, sponsorCpm: 25, sponsorSlots: 2, affiliateRate: 0.005, affiliateFee: 8, productRate: 0.005, productPrice: 24, memberRate: 0.005, memberPrice: 6 })
  assert.deepEqual(a.map((x) => Math.round(x.value)), [200, 1000, 800, 2400, 600])
})
test('sensitivity ranks the most dangerous assumption first', () => {
  const s = m.sensitivity([{ key: 'fixed', label: 'fixed', value: 10 }, { key: 'price', label: 'price', value: 100 }], 0.2, (v) => v.price * 10 - v.fixed)
  assert.equal(s[0].label, 'price'); near(s[0].more - s[0].less, 400)
})

test('the finished Tempo plan says what the model calculates', () => {
  const run = (added: number, fixedLater = plan.fixed) => {
    const s = m.subscription({ start: 0, added, churn: 1 - plan.repeat / 100, price: plan.price, variable: plan.variable, fixed: plan.fixed, cac: plan.cac, months: 36 })
    const pay = m.loanPayment(18000, 0.07, 48)
    let cash = plan.cash, low = cash
    for (let t = 1; t <= 36; t++) {
      cash += s.cash[t] - s.cash[t - 1] - (t <= 12 ? (18000 * 0.07) / 12 : pay) + (t >= 4 ? plan.fixed - fixedLater : 0)
      low = Math.min(low, cash)
    }
    return { ...s, afterLoan: low }
  }
  const base = run(plan.added), careful = run(plan.added * 0.7)
  assert.equal(base.breakEvenMonth, 14); near(base.low, -21300, 50); near(base.customers[24], 259, 1)
  assert.equal(careful.breakEvenMonth, 20); near(careful.low, -26330, 50)
  assert.equal(m.breakEven(plan.price, plan.variable, plan.fixed + plan.added * plan.cac), 172)
  near(m.loanPayment(18000, 0.07, 60), 356, 1)
  near(base.afterLoan, 6436, 5); near(careful.afterLoan, -1205, 5); near(run(plan.added * 0.7, 1500).afterLoan, 12739, 5)
})
