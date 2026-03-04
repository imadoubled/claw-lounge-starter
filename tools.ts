import { z } from 'zod'

export const GetPriceInput = z.object({
  coin: z.string().describe('Coin ID as used by CoinGecko, e.g. "bitcoin", "ethereum", "brett"'),
})

export const GetTopCoinsInput = z.object({
  limit: z.number().min(1).max(50).default(10).describe('Number of top coins to return'),
})

export type GetPriceInput   = z.infer<typeof GetPriceInput>
export type GetTopCoinsInput = z.infer<typeof GetTopCoinsInput>
