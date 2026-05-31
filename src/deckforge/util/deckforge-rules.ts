import type { CardFaction, DeckAnalysis, DeckPass, ForgeCard } from './deckforge-types'

import { DECK_SIZE } from './deckforge-cards'

const rarityCaps = {
  common: 8,
  epic: 2,
  legendary: 1,
  rare: 4,
} as const

export function analyzeDeck(cards: ForgeCard[]): DeckAnalysis {
  const issues: string[] = []
  const factionCounts = countBy(cards, (card) => card.faction)
  const rarityCounts = countBy(cards, (card) => card.rarity)
  const classCounts = countBy(cards, (card) => card.class)
  const tagCounts = countTags(cards)
  const curve = Array.from({ length: 6 }, (_, cost) => ({
    cost,
    count: cards.filter((card) => card.cost === cost).length,
  })).filter((entry) => entry.cost > 0)

  if (cards.length !== DECK_SIZE) {
    issues.push(`Deck pass requires exactly ${DECK_SIZE} cards; ${cards.length} selected.`)
  }
  if (Object.keys(factionCounts).length > 2) {
    issues.push('Legal passes may use at most two factions.')
  }
  for (const [rarity, cap] of Object.entries(rarityCaps)) {
    if ((rarityCounts[rarity] ?? 0) > cap) {
      issues.push(`${rarity} cards exceed cap of ${cap}.`)
    }
  }
  if ((classCounts.Engine ?? 0) < 2) {
    issues.push('Readiness model expects at least two engine cards.')
  }
  if ((classCounts.Assault ?? 0) < 2) {
    issues.push('A playable arena deck needs at least two assault threats.')
  }
  if (cards.filter((card) => card.cost <= 2).length < 3) {
    issues.push('Mana curve is too top-heavy; add three or more cards at cost 1-2.')
  }

  const rawSynergy =
    Object.values(tagCounts).filter((count) => count > 1).length * 12 +
    ((tagCounts.finisher ?? 0) > 0 ? 10 : 0) +
    ((tagCounts.draw ?? 0) > 0 && (tagCounts.ramp ?? 0) > 0 ? 8 : 0) +
    ((tagCounts.guard ?? 0) > 0 && (tagCounts.heal ?? 0) > 0 ? 8 : 0)
  const risk = cards.length ? Math.round((cards.reduce((total, card) => total + card.risk, 0) / cards.length) * 20) : 0
  const synergy = clamp(rawSynergy + cards.reduce((total, card) => total + card.power, 0), 0, 100)
  const legalityScore = clamp(100 - issues.length * 18 + Math.round(synergy / 8) - Math.round(risk / 6), 0, 100)
  const readiness = issues.length ? 'illegal' : legalityScore > 84 ? 'ready' : 'warming'

  return {
    curve,
    dominantFaction: getDominantFaction(factionCounts),
    issues,
    legalityScore,
    readiness,
    risk,
    synergy,
    winCondition: getWinCondition(tagCounts, classCounts),
  }
}

export function createDeckPass(cards: ForgeCard[], owner?: string): DeckPass {
  const fingerprint = cards
    .map((card) => card.id)
    .sort()
    .join('-')
  const suffix = hashText(fingerprint || 'empty')
    .toString(16)
    .padStart(6, '0')
    .slice(0, 6)
    .toUpperCase()
  return {
    cards,
    id: `DF-${suffix}`,
    name: `DeckForge Pass ${suffix}`,
    owner,
  }
}

export function decodeDeck(cardIds: null | string, pool: ForgeCard[]) {
  const ids = cardIds?.split(',').filter(Boolean) ?? []
  return ids.map((id) => pool.find((card) => card.id === id)).filter((card): card is ForgeCard => Boolean(card))
}

export function encodeDeck(cards: ForgeCard[]) {
  return cards.map((card) => card.id).join(',')
}

function clamp(value: number, minimum: number, maximum: number) {
  return Math.max(minimum, Math.min(maximum, value))
}

function countBy<T extends string>(cards: ForgeCard[], getKey: (card: ForgeCard) => T) {
  return cards.reduce<Record<string, number>>((counts, card) => {
    const key = getKey(card)
    counts[key] = (counts[key] ?? 0) + 1
    return counts
  }, {})
}

function countTags(cards: ForgeCard[]) {
  return cards.reduce<Record<string, number>>((counts, card) => {
    for (const tag of card.tags) counts[tag] = (counts[tag] ?? 0) + 1
    return counts
  }, {})
}

function getDominantFaction(factionCounts: Record<string, number>): 'Mixed' | CardFaction {
  const entries = Object.entries(factionCounts).sort((left, right) => right[1] - left[1])
  if (!entries.length || entries.length > 2) return 'Mixed'
  return entries[0][0] as CardFaction
}

function getWinCondition(tagCounts: Record<string, number>, classCounts: Record<string, number>) {
  if ((tagCounts.finisher ?? 0) > 0 && (tagCounts.ramp ?? 0) > 1) return 'Ramp into resilient finisher pressure.'
  if ((tagCounts.burn ?? 0) > 2) return 'Fast burn lanes with burst finish.'
  if ((tagCounts.discard ?? 0) > 1 && (tagCounts.lock ?? 0) > 0) return 'Deny hand resources and lock exhausted lanes.'
  if ((classCounts.Assault ?? 0) >= 3) return 'Tempo board pressure backed by utility engines.'
  return 'Balanced midrange with provenance-ready loadout identity.'
}

function hashText(value: string) {
  let hash = 0
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) % 0xffffff
  }
  return hash
}
