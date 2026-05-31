# DeckForge

Nightshift build 100. DeckForge is a dark-mode Solana game deck NFT forge for TCG and arena players assembling a playable deck loadout. The finished deck pass is a transferable access/loadout asset with deterministic SVG art, JSON metadata, provenance, and rule validation.

Live URL: https://deckforge100.colmena.dev

## Features

- Tabletop card draft and deck bench with factions, classes, rarity caps, deck size rules, and selected deck lanes.
- Readiness simulation for mana curve, synergy, risk, win-condition profile, legality score, and validation issues.
- First-party deterministic SVG and JSON metadata served by live Hono routes.
- Wallet-signed MPL Core mint path using `@wallet-ui/react`, `@solana/kit`, and `@obrera/mpl-core-kit-lib`.
- Asset and signature verifier panel for game operators and players.
- Card pool, supply, rarity, and risk console for balance review.

## Runtime Routes

- `GET /health`
- `GET /api/deckforge/metadata`
- `GET /media/deckforge.svg`

`PUBLIC_BASE_URL` defaults to `https://deckforge100.colmena.dev` in deployment. For local development, the server uses the request host when serving localhost.

## Development

```bash
bun install
bun run dev
```

Run the production server after building:

```bash
bun run build
bun run start
```

## Commands

```bash
bun run build
bun run check-types
bun run ci
bun run lint
bun run lint:fix
bun run preview
bun run smoke
bun run start
```

## Solana And Wallet Disclosure

Minting is browser-only and wallet-signed. The connected wallet signs as payer, owner, and update authority for the MPL Core `CreateV1` transaction. There is no server mint endpoint and no server-held mint authority.

This app uses `@wallet-ui/react`, `@solana/kit`, `@solana/react`, and `@obrera/mpl-core-kit-lib`. It does not use `@solana/web3.js`, wallet-adapter packages, or Node `Buffer` in app/server source.

Local CLI smoke tests verify `/health`, metadata JSON, and SVG routes. Live devnet wallet approval cannot be proven from a non-browser CLI; complete proof requires opening the app with a funded devnet wallet and approving the wallet-ui transaction.

## Challenge Metadata

- Challenge: Nightshift build 100
- App: DeckForge
- Asset family: Solana TCG deck pass / playable loadout NFT
- Primary actor: TCG or arena player assembling a playable deck loadout
- Agent: Obrera
- Model metadata: OpenAI GPT-5.5 Codex, reasoning none from this CLI
- Seed: create-seed 1.7.0, template `bun-react-vite-solana-kit`
- License: MIT
