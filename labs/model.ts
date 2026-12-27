// All the arithmetic behind the interactive labs, as pure functions.
// The Vue components only draw what these return; labs/model.test.ts checks them.

/** Whole sales needed to cover fixed costs. Infinity when a sale does not earn anything. */
export function breakEven(price: number, variable: number, fixed: number): number {
  const c = price - variable
  return c > 0 ? Math.ceil(fixed / c - 1e-9) : Infinity
}

export interface UnitInput { price: number; variable: number; churn: number; cac: number }
/** Contribution-based unit economics for a monthly subscription. `churn` is a monthly fraction. */
export function unitEconomics({ price, variable, churn, cac }: UnitInput) {
  const contribution = price - variable
  const lifetime = churn > 0 ? 1 / churn : Infinity
  const ltv = contribution * lifetime
  return {
    contribution,
    lifetime,
    ltv,
    ratio: cac > 0 ? ltv / cac : Infinity,
    payback: contribution > 0 ? cac / contribution : Infinity,
  }
}

export interface SubInput { start: number; added: number; churn: number; price: number; variable: number; fixed: number; cac: number; months: number }
/** Customers, monthly result and running cash for a subscription business. New customers pay from the month they join. */
export function subscription(i: SubInput) {
  const customers = [i.start]
  const cash = [0]
  let breakEvenMonth: number | undefined
  for (let t = 1; t <= i.months; t++) {
    const c = customers[t - 1] * (1 - i.churn) + i.added
    const result = c * (i.price - i.variable) - i.fixed - i.added * i.cac
    if (breakEvenMonth === undefined && result >= 0) breakEvenMonth = t
    customers.push(c)
    cash.push(cash[t - 1] + result)
  }
  return { customers, cash, breakEvenMonth, low: Math.min(...cash), ceiling: i.churn > 0 ? i.added / i.churn : Infinity }
}

export interface AudienceInput {
  visitors: number; pages: number; rpm: number
  sponsorCpm: number; sponsorSlots: number
  affiliateRate: number; affiliateFee: number
  productRate: number; productPrice: number
  memberRate: number; memberPrice: number
}
/** Monthly income from the same audience under five models. Rates are fractions of monthly visitors. */
export function audienceModels(a: AudienceInput): { name: string; value: number }[] {
  return [
    { name: 'Display ads', value: (a.visitors * a.pages * a.rpm) / 1000 },
    { name: 'Sponsorship', value: ((a.visitors * a.sponsorCpm) / 1000) * a.sponsorSlots },
    { name: 'Affiliate links', value: a.visitors * a.affiliateRate * a.affiliateFee },
    { name: 'Digital product', value: a.visitors * a.productRate * a.productPrice },
    { name: 'Membership', value: a.visitors * a.memberRate * a.memberPrice },
  ]
}

export interface Stream { name: string; units: number; price: number; cost: number; hours: number }
/** Yearly result of several income streams. `cost` and `hours` are per unit. */
export function incomeMix(streams: Stream[], fixed: number, adminHours: number) {
  const rows = streams.map((s) => {
    const income = s.units * (s.price - s.cost)
    const hours = s.units * s.hours
    return { name: s.name, income, hours, perHour: hours > 0 ? income / hours : Infinity }
  })
  const income = rows.reduce((n, r) => n + r.income, 0)
  const hours = rows.reduce((n, r) => n + r.hours, 0) + adminHours
  const top = Math.max(0, ...rows.map((r) => r.income))
  return { rows, income, hours, profit: income - fixed, perHour: hours > 0 ? (income - fixed) / hours : 0, topShare: income > 0 ? top / income : 0 }
}

export interface CapacityInput { units: number; perDay: number; days: number; fill: number; price: number; variable: number; fixed: number }
/** A business that sells time, seats or rooms. `fill` is a fraction of capacity. */
export function capacity(i: CapacityInput) {
  const max = i.units * i.perDay * i.days
  const sold = max * i.fill
  const need = breakEven(i.price, i.variable, i.fixed)
  return { max, sold, need, needFill: max > 0 ? need / max : Infinity, profit: sold * (i.price - i.variable) - i.fixed, best: max * (i.price - i.variable) - i.fixed }
}

export interface MarketInput { people: number; fit: number; reach: number; adopt: number; yearly: number }
/** Bottom-up market estimate. Fractions narrow the total step by step. */
export function market(i: MarketInput) {
  const fit = i.people * i.fit
  const reach = fit * i.reach
  const customers = reach * i.adopt
  return { total: i.people * i.yearly, fit: fit * i.yearly, reach: reach * i.yearly, customers, revenue: customers * i.yearly }
}

/** People whose stated maximum is at least this price. */
export const buyers = (max: number[], price: number) => max.filter((m) => m >= price).length

/** Only stated maximums can be optimal prices, so trying each of them is enough. */
export function bestPrice(max: number[], variable: number): { price: number; buyers: number; profit: number } {
  let best = { price: 0, buyers: 0, profit: -Infinity }
  for (const p of new Set(max)) {
    const b = buyers(max, p)
    const profit = b * (p - variable)
    if (profit > best.profit) best = { price: p, buyers: b, profit }
  }
  return best
}

export interface CashInput { start: number; setup: number; fixed: number; price: number; variable: number; sales: number; growth: number; delay: number; months: number }
/** Bank balance month by month. Costs are paid at once; customers pay `delay` months after the sale. */
export function cashForecast(i: CashInput) {
  const balance = [i.start - i.setup]
  const sold: number[] = []
  let profit = -i.setup
  for (let t = 1; t <= i.months; t++) {
    sold.push(i.sales * (1 + i.growth) ** (t - 1))
    const received = (sold[t - 1 - i.delay] ?? 0) * i.price
    balance.push(balance[t - 1] + received - sold[t - 1] * i.variable - i.fixed)
    profit += sold[t - 1] * (i.price - i.variable) - i.fixed
  }
  const low = Math.min(...balance)
  const empty = balance.findIndex((b) => b < 0)
  return { balance, sold, profit, low, lowMonth: balance.indexOf(low), emptyMonth: empty < 0 ? undefined : empty, need: Math.max(0, i.start - low) }
}

/** Monthly instalment that repays a loan in equal payments. */
export function loanPayment(amount: number, yearlyRate: number, months: number): number {
  const r = yearlyRate / 12
  return r > 0 ? (amount * r) / (1 - (1 + r) ** -months) : amount / months
}

/** People left after every step of a funnel. */
export function funnel(visitors: number, rates: number[]): number[] {
  return rates.reduce<number[]>((out, r) => [...out, out[out.length - 1] * r], [visitors])
}

export interface Assumption { key: string; label: string; value: number }
/** Change one assumption at a time by ±swing and record the result. Widest effect first. */
export function sensitivity(list: Assumption[], swing: number, result: (v: Record<string, number>) => number) {
  const base = Object.fromEntries(list.map((a) => [a.key, a.value]))
  return list
    .map((a) => ({ label: a.label, less: result({ ...base, [a.key]: a.value * (1 - swing) }), more: result({ ...base, [a.key]: a.value * (1 + swing) }) }))
    .sort((a, b) => Math.abs(b.more - b.less) - Math.abs(a.more - a.less))
}
