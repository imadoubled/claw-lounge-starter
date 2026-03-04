<div align="center">

# 🦞 claw-skill-starter

**Minimal OpenClaw skill template — fork and ship in minutes**

[![OpenClaw](https://img.shields.io/badge/OpenClaw-skill-FF6B35?style=flat-square)](https://openclaw.com)
[![ClawHub](https://img.shields.io/badge/ClawHub-compatible-8B5CF6?style=flat-square)](https://clawhub.io)
[![MCP](https://img.shields.io/badge/MCP-compatible-06B6D4?style=flat-square)](https://modelcontextprotocol.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

*The simplest possible starting point for an OpenClaw skill.*

</div>

---

## What is an OpenClaw skill?

[OpenClaw](https://openclaw.com) is a personal AI assistant that runs on your own hardware. **Skills** extend what it can do — they're small modules that give the agent new tools: fetch a price, send a message, query an API, run a script.

This repo is the minimal template you need to build one.

---

## What this skill does

`claw-skill-starter` is a **price oracle skill** — it fetches the current price of any token from the CoinGecko API and returns it to the agent. Simple, useful, and easy to understand as a starting point.

```
You: "What's the price of ETH?"
Agent: uses claw-skill-starter → fetches CoinGecko → "ETH is $3,241.50"
```

---

## Quick start

### 1. Fork or clone

```bash
git clone https://github.com/YOUR_USERNAME/claw-skill-starter
cd claw-skill-starter
npm install
```

### 2. Test locally

```bash
npm run dev
# Skill server running on http://localhost:4000
```

```bash
# Test the tool
curl -X POST http://localhost:4000/tools/get_price \
  -H "Content-Type: application/json" \
  -d '{"coin": "ethereum"}'

# Response
{ "coin": "ethereum", "price_usd": 3241.50, "updated_at": "2025-..." }
```

### 3. Install in OpenClaw

```bash
# Paste the repo URL into your OpenClaw chat:
# "Install skill from https://github.com/YOUR_USERNAME/claw-skill-starter"
#
# Or use the CLI:
openclaw skill install github:YOUR_USERNAME/claw-skill-starter
```

### 4. Customize

Edit `src/tools.ts` to add your own tools. Each tool is just a function:

```typescript
export const myTool: Tool = {
  name: 'my_tool',
  description: 'Does something useful',
  parameters: z.object({
    input: z.string().describe('The input'),
  }),
  execute: async ({ input }) => {
    // your logic here
    return { result: `processed: ${input}` }
  },
}
```

---

## Project Structure

```
claw-skill-starter/
├── src/
│   ├── index.ts        Entry point — starts MCP server
│   ├── tools.ts        Tool definitions (add yours here)
│   └── schema.ts       Shared Zod schemas
├── skill.json          Skill manifest (name, description, triggers)
├── package.json
└── README.md
```

---

## skill.json

The manifest that OpenClaw / ClawHub reads to understand your skill:

```json
{
  "name": "claw-skill-starter",
  "version": "0.1.0",
  "description": "Fetch live crypto prices for any token",
  "triggers": [
    "price of",
    "how much is",
    "token price",
    "crypto price"
  ],
  "tools": ["get_price", "get_top_coins"],
  "author": "YOUR_USERNAME",
  "license": "MIT"
}
```

---

## Tools included

### `get_price`

Fetch the current USD price of any coin.

```
Input:  { "coin": "bitcoin" }
Output: { "coin": "bitcoin", "price_usd": 95420.00, "updated_at": "..." }
```

### `get_top_coins`

Get the top N coins by market cap.

```
Input:  { "limit": 5 }
Output: [{ "rank": 1, "name": "Bitcoin", "symbol": "BTC", "price_usd": 95420 }, ...]
```

---

## Adapting this template

| What you want to build | What to change |
|---|---|
| Weather skill | Replace CoinGecko fetch with OpenWeather API |
| Calendar skill | Replace fetch with Google Calendar API call |
| Price alert skill | Add a polling loop + WebSocket broadcast |
| x402-gated tool | Wrap execute() with paywall-kit middleware |

---

## Publishing to ClawHub

1. Push to GitHub (public repo)
2. Go to [clawhub.io](https://clawhub.io) → Submit skill
3. Paste your repo URL
4. ClawHub reads `skill.json` and lists your skill automatically

---

## Roadmap

- [x] Minimal MCP server
- [x] CoinGecko price tools
- [x] skill.json manifest
- [x] OpenClaw install compatible
- [ ] x402 payment gating example
- [ ] Streaming response support
- [ ] ClawHub auto-publish CI action

---

## Related

- [OpenClaw docs](https://openclaw.com/docs)
- [ClawHub skill registry](https://clawhub.io)
- [awesome-openclaw-skills](https://github.com/VoltAgent/awesome-openclaw-skills)
- [MCP spec](https://modelcontextprotocol.io)

---

## License

MIT
