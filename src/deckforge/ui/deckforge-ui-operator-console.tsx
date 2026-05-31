import { SlidersHorizontal } from 'lucide-react'

import type { ForgeCard } from '../util/deckforge-types'

export function DeckforgeUiOperatorConsole({ cards }: { cards: ForgeCard[] }) {
  const totalSupply = cards.reduce((total, card) => total + card.supply, 0)
  const lowSupply = cards.filter((card) => card.supply < 150)
  const averageRisk = cards.length
    ? Math.round((cards.reduce((total, card) => total + card.risk, 0) / cards.length) * 10) / 10
    : 0

  return (
    <section className="rounded-lg border border-slate-800 bg-slate-950/80 p-4">
      <div className="flex items-center gap-2">
        <SlidersHorizontal className="size-5 text-emerald-300" />
        <h2 className="text-lg font-semibold text-slate-50">Operator Balance Console</h2>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <BalanceCell label="Pool Supply" value={totalSupply.toLocaleString()} />
        <BalanceCell label="Scarce Cards" value={lowSupply.length.toString()} />
        <BalanceCell label="Average Risk" value={averageRisk.toString()} />
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="text-xs text-slate-500 uppercase">
            <tr>
              <th className="py-2">Card</th>
              <th>Faction</th>
              <th>Rarity</th>
              <th>Supply</th>
              <th>Risk</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {cards.map((card) => (
              <tr className="text-slate-300" key={card.id}>
                <td className="py-2 text-slate-100">{card.name}</td>
                <td>{card.faction}</td>
                <td>{card.rarity}</td>
                <td>{card.supply}</td>
                <td>{card.risk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function BalanceCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-slate-800 bg-slate-900 p-3">
      <div className="text-xs text-slate-400">{label}</div>
      <div className="mt-1 text-xl font-semibold text-slate-50">{value}</div>
    </div>
  )
}
