export type CardClass = 'Assault' | 'Control' | 'Engine' | 'Support'

export type CardFaction = 'Aegis' | 'Ember' | 'Null' | 'Verdant'

export type CardRarity = 'common' | 'epic' | 'legendary' | 'rare'

export interface DeckAnalysis {
  curve: { cost: number; count: number }[]
  dominantFaction: 'Mixed' | CardFaction
  issues: string[]
  legalityScore: number
  readiness: 'illegal' | 'ready' | 'warming'
  risk: number
  synergy: number
  winCondition: string
}

export interface DeckMetadata {
  attributes: { trait_type: string; value: number | string }[]
  description: string
  external_url: string
  image: string
  name: string
  properties: {
    category: string
    creators: { address: string; share: number; verified: boolean }[]
    files: { type: string; uri: string }[]
  }
  symbol: string
}

export interface DeckPass {
  cards: ForgeCard[]
  id: string
  name: string
  owner?: string
}

export interface ForgeCard {
  class: CardClass
  cost: number
  faction: CardFaction
  id: string
  name: string
  power: number
  rarity: CardRarity
  risk: number
  supply: number
  tags: string[]
  text: string
}
