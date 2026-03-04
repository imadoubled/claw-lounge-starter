/**
 * Tool definitions for claw-skill-starter.
 * Add your own tools here — each one becomes available to the OpenClaw agent.
 */
import { GetPriceInput, GetTopCoinsInput } from './schema'

const COINGECKO = 'https://api.coingecko.com/api/v3'

// ─── get_price ───────────────────────────────────────────────────────────────

export async function get_price(input: GetPriceInput) {
  const coin = input.coin.toLowerCase().trim()
  const url = `${COINGECKO}/simple/price?ids=${encodeURIComponent(coin)}&vs_currencies=usd&include_last_updated_at=true`

  const res  = await fetch(url)
  if (!res.ok) throw new Error(`CoinGecko error: ${res.status}`)

  const data = await res.json() as Record<string, { usd: number; last_updated_at: number }>

  if (!data[coin]) {
    throw new Error(`Coin "${coin}" not found. Try the CoinGecko ID (e.g. "bitcoin", "ethereum").`)
  }

  return {
    coin,
    price_usd:  data[coin].usd,
    updated_at: new Date(data[coin].last_updated_at * 1000).toISOString(),
  }
}

// ─── get_top_coins ────────────────────────────────────────────────────────────

export async function get_top_coins(input: GetTopCoinsInput) {
  const limit = input.limit ?? 10
  const url = `${COINGECKO}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1`

  const res  = await fetch(url)
  if (!res.ok) throw new Error(`CoinGecko error: ${res.status}`)

  const data = await res.json() as any[]

  return data.map((c, i) => ({
    rank:      i + 1,
    id:        c.id,
    name:      c.name,
    symbol:    (c.symbol as string).toUpperCase(),
    price_usd: c.current_price,
    market_cap: c.market_cap,
    change_24h: c.price_change_percentage_24h,
  }))
}
