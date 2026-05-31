import { Plus, Search } from 'lucide-react'

import { Button } from '@/core/ui/button'
import { Input } from '@/core/ui/input'

import type { CardFaction, ForgeCard } from '../util/deckforge-types'

const factions: ('All' | CardFaction)[] = ['All', 'Aegis', 'Ember', 'Null', 'Verdant']

export function DeckforgeUiCardBinder({
  cards,
  filter,
  selectedCount,
  setFilter,
  toggleCard,
}: {
  cards: ForgeCard[]
  filter: 'All' | CardFaction
  selectedCount: (card: ForgeCard) => number
  setFilter: (filter: 'All' | CardFaction) => void
  toggleCard: (card: ForgeCard) => void
}) {
  return (
    <section className="min-h-0 rounded-lg border border-slate-800 bg-slate-950/80">
      <div className="flex flex-col gap-3 border-b border-slate-800 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-50">Draft Binder</h2>
          <p className="text-sm text-slate-400">Pick 8 cards across at most two factions.</p>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <Search className="size-4 text-slate-500" />
          <Input className="h-9 w-44 border-slate-800 bg-slate-900 text-slate-400" readOnly value="Supply indexed" />
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto border-b border-slate-800 p-3">
        {factions.map((faction) => (
          <Button
            className="shrink-0"
            key={faction}
            onClick={() => setFilter(faction)}
            size="sm"
            variant={filter === faction ? 'default' : 'secondary'}
          >
            {faction}
          </Button>
        ))}
      </div>
      <div className="grid max-h-[650px] gap-3 overflow-y-auto p-3 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <button
            className="group min-h-48 rounded-lg border border-slate-800 bg-slate-900 p-3 text-left transition hover:border-emerald-300 hover:bg-slate-900/80"
            key={card.id}
            onClick={() => toggleCard(card)}
            type="button"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-slate-50">{card.name}</div>
                <div className="mt-1 text-xs tracking-wide text-slate-400 uppercase">
                  {card.faction} / {card.class}
                </div>
              </div>
              <span className="rounded-md bg-slate-950 px-2 py-1 text-sm font-bold text-emerald-300">{card.cost}</span>
            </div>
            <p className="mt-4 min-h-10 text-sm text-slate-300">{card.text}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {card.tags.map((tag) => (
                <span className="rounded bg-slate-800 px-2 py-1 text-xs text-slate-300" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
              <span>
                {card.rarity} / supply {card.supply}
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <Plus className="size-3.5" />
                {selectedCount(card) ? `x${selectedCount(card)}` : 'bench'}
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
