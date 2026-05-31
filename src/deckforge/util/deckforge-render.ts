import type { DeckMetadata, ForgeCard } from './deckforge-types'

import { DECKFORGE_BASE_URL, DECKFORGE_CARDS } from './deckforge-cards'
import { analyzeDeck, createDeckPass, decodeDeck, encodeDeck } from './deckforge-rules'

export function createDeckForgeMetadata(cards: ForgeCard[], baseUrl = DECKFORGE_BASE_URL): DeckMetadata {
  const deckPass = createDeckPass(cards)
  const analysis = analyzeDeck(cards)
  const params = new URLSearchParams({ cards: encodeDeck(cards) })
  return {
    attributes: [
      { trait_type: 'Deck Id', value: deckPass.id },
      { trait_type: 'Readiness', value: analysis.readiness },
      { trait_type: 'Legality Score', value: analysis.legalityScore },
      { trait_type: 'Synergy', value: analysis.synergy },
      { trait_type: 'Risk', value: analysis.risk },
      { trait_type: 'Dominant Faction', value: analysis.dominantFaction },
      { trait_type: 'Card Count', value: cards.length },
    ],
    description:
      'DeckForge is a wallet-signed Solana game deck pass: a transferable playable loadout/access asset with deterministic SVG art, provenance, and rules metadata.',
    external_url: baseUrl,
    image: `${baseUrl}/media/deckforge.svg?${params.toString()}`,
    name: deckPass.name,
    properties: {
      category: 'image',
      creators: [{ address: 'DeckForge Nightshift 100', share: 100, verified: false }],
      files: [{ type: 'image/svg+xml', uri: `${baseUrl}/media/deckforge.svg?${params.toString()}` }],
    },
    symbol: 'DFPASS',
  }
}

export function deckForgeFromSearchParams(searchParams: URLSearchParams) {
  const cards = decodeDeck(searchParams.get('cards'), DECKFORGE_CARDS)
  return createDeckPass(cards.length ? cards : DECKFORGE_CARDS.slice(0, 8), searchParams.get('owner') ?? undefined)
}

export function renderDeckForgeSvg(cards: ForgeCard[]) {
  const deckPass = createDeckPass(cards)
  const analysis = analyzeDeck(cards)
  const lanes = cards.slice(0, 8)
  const colorByFaction = {
    Aegis: '#7dd3fc',
    Ember: '#fb7185',
    Null: '#c4b5fd',
    Verdant: '#86efac',
  }
  const laneMarkup = lanes
    .map((card, index) => {
      const x = 50 + (index % 4) * 170
      const y = 190 + Math.floor(index / 4) * 205
      const color = colorByFaction[card.faction]
      return `<g>
        <rect x="${x}" y="${y}" width="142" height="176" rx="10" fill="#111827" stroke="${color}" stroke-width="3"/>
        <rect x="${x + 12}" y="${y + 12}" width="118" height="52" rx="8" fill="${color}" opacity="0.2"/>
        <text x="${x + 16}" y="${y + 38}" fill="#f8fafc" font-size="15" font-weight="700">${escapeXml(card.name)}</text>
        <text x="${x + 16}" y="${y + 60}" fill="${color}" font-size="12">${card.faction} / ${card.rarity}</text>
        <text x="${x + 16}" y="${y + 94}" fill="#cbd5e1" font-size="12">Cost ${card.cost} | Power ${card.power}</text>
        <text x="${x + 16}" y="${y + 122}" fill="#94a3b8" font-size="11">${card.tags.join(' + ')}</text>
        <circle cx="${x + 116}" cy="${y + 150}" r="17" fill="${color}"/>
        <text x="${x + 111}" y="${y + 156}" fill="#020617" font-size="16" font-weight="800">${card.cost}</text>
      </g>`
    })
    .join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="700" viewBox="0 0 800 700" role="img" aria-label="DeckForge deck pass">
    <rect width="800" height="700" fill="#05070d"/>
    <path d="M0 120 H800 M0 610 H800" stroke="#1f2937" stroke-width="2"/>
    <text x="50" y="70" fill="#f8fafc" font-family="Inter, Arial, sans-serif" font-size="44" font-weight="800">${deckPass.name}</text>
    <text x="52" y="105" fill="#94a3b8" font-family="Inter, Arial, sans-serif" font-size="16">Transferable playable loadout | ${analysis.dominantFaction} | ${analysis.readiness}</text>
    <rect x="580" y="38" width="165" height="74" rx="12" fill="#0f172a" stroke="#334155"/>
    <text x="602" y="70" fill="#86efac" font-size="15" font-weight="700">Score ${analysis.legalityScore}</text>
    <text x="602" y="95" fill="#cbd5e1" font-size="13">Synergy ${analysis.synergy} / Risk ${analysis.risk}</text>
    ${laneMarkup}
    <text x="50" y="635" fill="#f8fafc" font-size="18" font-weight="700">${escapeXml(analysis.winCondition)}</text>
    <text x="50" y="662" fill="#64748b" font-size="12">DeckForge Nightshift build 100 deterministic first-party SVG metadata</text>
  </svg>`
}

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}
