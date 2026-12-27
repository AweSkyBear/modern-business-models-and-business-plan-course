import { onMounted, reactive, ref, watch } from 'vue'

/** Currency symbol, shared by every lab and remembered in this browser. */
export const currency = ref('€')
let loaded = false

export function read<T>(key: string): T | undefined {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : undefined
  } catch {
    return undefined
  }
}
export function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable: the lab still works, it just forgets */
  }
}
export function useCurrency() {
  onMounted(() => {
    if (loaded) return
    loaded = true
    currency.value = read<string>('bizmodel-currency') ?? currency.value
    watch(currency, (v) => write('bizmodel-currency', v))
  })
  return currency
}

/** Reactive numbers that survive a reload. Loaded after mount so server and client HTML match. */
export function useSaved<T extends Record<string, any>>(key: string, defaults: T): T {
  const m = reactive({ ...defaults }) as T
  onMounted(() => {
    const saved = read<Partial<T>>(key)
    if (saved) for (const k of Object.keys(defaults)) if (typeof saved[k] === typeof defaults[k]) (m as any)[k] = saved[k]
    watch(m, () => write(key, m), { deep: true })
  })
  return m
}

const nf = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })
export function money(v: number): string {
  if (!Number.isFinite(v)) return '∞'
  const r = Math.round(v)
  return `${r < 0 ? '−' : ''}${currency.value}${nf.format(Math.abs(r))}`
}
export function short(v: number): string {
  const a = Math.abs(v)
  const s = a >= 1e6 ? `${+(a / 1e6).toFixed(1)}M` : a >= 1e3 ? `${+(a / 1e3).toFixed(a < 1e4 ? 1 : 0)}k` : `${Math.round(a)}`
  return `${v < 0 ? '−' : ''}${currency.value}${s}`
}
export const pct = (v: number, d = 0) => `${(v * 100).toFixed(d)}%`
export function duration(months: number): string {
  if (!Number.isFinite(months)) return 'never'
  const y = Math.floor(months / 12)
  const m = Math.round(months % 12)
  return [y && `${y} yr`, (m || !y) && `${m} mo`].filter(Boolean).join(' ')
}
