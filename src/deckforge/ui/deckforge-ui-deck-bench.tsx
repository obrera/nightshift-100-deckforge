import { Minus } from 'lucide-react'

import { Button } from '@/core/ui/button'

import type { ForgeCard } from '../util/deckforge-types'

import { DECK_SIZE } from '../util/deckforge-cards'

export function DeckforgeUiDeckBench({
  cards,
  removeCard,
}: {
  cards: ForgeCard[]
  removeCard: (card: ForgeCard) => void
}) {
  const slots = Array.from({ length: DECK_SIZE }, (_, index) => cards[index])

  return (
    <section className="rounded-lg border border-slate-800 bg-slate-950/80">
      <div className="border-b border-slate-800 p-4">
        <h2 className="text-lg font-semibold text-slate-50">Deck Bench</h2>
        <p className="text-sm text-slate-400">Main lane, engine lane, finisher lane, and side pressure.</p>
      </div>
      <div className="grid gap-3 p-3 sm:grid-cols-2">
        {slots.map((card, index) => (
          <div
            className="flex min-h-28 items-center justify-between gap-3 rounded-lg border border-dashed border-slate-800 bg-slate-900/50 p-3"
            key={card?.id ?? index}
          >
            {card ? (
              <>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-slate-50">{card.name}</div>
                  <div className="mt-1 text-xs text-slate-400">
                    Slot {index + 1} / {card.faction} / cost {card.cost}
                  </div>
                  <div className="mt-2 flex gap-1">
                    {card.tags.slice(0, 2).map((tag) => (
                      <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[11px] text-slate-300" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <Button
                  aria-label={`Remove ${card.name}`}
                  onClick={() => removeCard(card)}
                  size="icon"
                  variant="secondary"
                >
                  <Minus className="size-4" />
                </Button>
              </>
            ) : (
              <span className="text-sm text-slate-500">Open card slot {index + 1}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
