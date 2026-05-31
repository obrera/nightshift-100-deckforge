import { Activity, AlertTriangle, ShieldCheck } from 'lucide-react'

import type { DeckAnalysis } from '../util/deckforge-types'

export function DeckforgeUiReadinessPanel({ analysis }: { analysis: DeckAnalysis }) {
  return (
    <section className="rounded-lg border border-slate-800 bg-slate-950/80 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-50">Readiness Sim</h2>
          <p className="mt-1 text-sm text-slate-400">{analysis.winCondition}</p>
        </div>
        {analysis.readiness === 'ready' ? (
          <ShieldCheck className="size-6 text-emerald-300" />
        ) : (
          <AlertTriangle className="size-6 text-amber-300" />
        )}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2">
        {[
          ['Legality', analysis.legalityScore],
          ['Synergy', analysis.synergy],
          ['Risk', analysis.risk],
        ].map(([label, value]) => (
          <div className="rounded-md border border-slate-800 bg-slate-900 p-3" key={label}>
            <div className="text-xs text-slate-400">{label}</div>
            <div className="mt-1 text-2xl font-bold text-slate-50">{value}</div>
          </div>
        ))}
      </div>
      <div className="mt-5">
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-200">
          <Activity className="size-4 text-emerald-300" />
          Mana curve
        </div>
        <div className="flex h-28 items-end gap-2">
          {analysis.curve.map((entry) => (
            <div className="flex flex-1 flex-col items-center gap-2" key={entry.cost}>
              <div
                className="w-full rounded-t bg-emerald-300/80"
                style={{ height: `${Math.max(10, entry.count * 24)}px` }}
              />
              <span className="text-xs text-slate-400">{entry.cost}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 space-y-2">
        {analysis.issues.length ? (
          analysis.issues.map((issue) => (
            <div
              className="rounded-md border border-amber-300/30 bg-amber-300/10 px-3 py-2 text-sm text-amber-100"
              key={issue}
            >
              {issue}
            </div>
          ))
        ) : (
          <div className="rounded-md border border-emerald-300/30 bg-emerald-300/10 px-3 py-2 text-sm text-emerald-100">
            Legal and ready for a wallet-signed deck pass mint.
          </div>
        )}
      </div>
    </section>
  )
}
