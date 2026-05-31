import { useWalletUi } from '@wallet-ui/react'
import { Boxes, Layers3 } from 'lucide-react'
import { useMemo, useState } from 'react'

import { useSolanaClient } from '@/solana/data-access/use-solana-client'

import type { CardFaction, ForgeCard } from '../util/deckforge-types'

import { useDeckforgeCardPoolQuery } from '../data-access/use-deckforge-card-pool-query'
import { useDeckforgeVerifier } from '../data-access/use-deckforge-verifier'
import { DeckforgeUiCardBinder } from '../ui/deckforge-ui-card-binder'
import { DeckforgeUiDeckBench } from '../ui/deckforge-ui-deck-bench'
import { DeckforgeUiOperatorConsole } from '../ui/deckforge-ui-operator-console'
import { DeckforgeUiPassPreview } from '../ui/deckforge-ui-pass-preview'
import { DeckforgeUiReadinessPanel } from '../ui/deckforge-ui-readiness-panel'
import { DeckforgeUiVerifierPanel } from '../ui/deckforge-ui-verifier-panel'
import { DECK_SIZE, DECKFORGE_CARDS } from '../util/deckforge-cards'
import { analyzeDeck } from '../util/deckforge-rules'
import { DeckforgeFeatureMint } from './deckforge-feature-mint'

export function Component() {
  return <DeckforgeFeatureEntry />
}

export function DeckforgeFeatureEntry() {
  const cardPoolQuery = useDeckforgeCardPoolQuery()
  const { account } = useWalletUi()
  const client = useSolanaClient()
  const verifier = useDeckforgeVerifier({ client })
  const [filter, setFilter] = useState<'All' | CardFaction>('All')
  const [deckCards, setDeckCards] = useState<ForgeCard[]>(DECKFORGE_CARDS.slice(0, DECK_SIZE))
  const cards = cardPoolQuery.data ?? DECKFORGE_CARDS
  const filteredCards = filter === 'All' ? cards : cards.filter((card) => card.faction === filter)
  const analysis = useMemo(() => analyzeDeck(deckCards), [deckCards])

  function toggleCard(card: ForgeCard) {
    setDeckCards((current) => {
      if (current.length >= DECK_SIZE)
        return current.filter((_, index) => index !== current.findIndex((entry) => entry.id === card.id))
      return [...current, card]
    })
  }

  function removeCard(card: ForgeCard) {
    setDeckCards((current) =>
      current.filter((_, index) => index !== current.findIndex((entry) => entry.id === card.id)),
    )
  }

  function selectedCount(card: ForgeCard) {
    return deckCards.filter((entry) => entry.id === card.id).length
  }

  return (
    <div className="min-h-full bg-[#05070d] text-slate-100">
      <header className="border-b border-slate-800 bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-md border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-sm text-emerald-200">
                <Boxes className="size-4" />
                Nightshift build 100
              </div>
              <h1 className="mt-4 text-4xl font-bold text-slate-50 sm:text-5xl">DeckForge</h1>
              <p className="mt-3 max-w-3xl text-base text-slate-300">
                Assemble a playable TCG loadout, validate the rules, preview deterministic pass art, and mint the deck
                as a transferable Solana asset signed by your connected wallet.
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-3">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Layers3 className="size-4 text-emerald-300" />
                Current bench
              </div>
              <div className="mt-1 text-2xl font-semibold text-slate-50">
                {deckCards.length}/{DECK_SIZE} cards
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto grid max-w-7xl gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)] lg:px-8">
        <DeckforgeUiCardBinder
          cards={filteredCards}
          filter={filter}
          selectedCount={selectedCount}
          setFilter={setFilter}
          toggleCard={toggleCard}
        />
        <div className="grid content-start gap-5">
          <DeckforgeUiDeckBench cards={deckCards} removeCard={removeCard} />
          <DeckforgeUiReadinessPanel analysis={analysis} />
          <DeckforgeUiPassPreview cards={deckCards} />
          <DeckforgeFeatureMint account={account ?? undefined} analysis={analysis} cards={deckCards} client={client} />
          <DeckforgeUiVerifierPanel isChecking={verifier.isChecking} verify={verifier.verify} />
          <DeckforgeUiOperatorConsole cards={cards} />
        </div>
      </main>
    </div>
  )
}
