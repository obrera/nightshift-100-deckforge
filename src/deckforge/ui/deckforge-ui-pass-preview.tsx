import { ExternalLink } from 'lucide-react'

import type { ForgeCard } from '../util/deckforge-types'

import { createDeckForgeMetadata, renderDeckForgeSvg } from '../util/deckforge-render'
import { encodeDeck } from '../util/deckforge-rules'

export function DeckforgeUiPassPreview({ cards }: { cards: ForgeCard[] }) {
  const metadata = createDeckForgeMetadata(cards)
  const params = new URLSearchParams({ cards: encodeDeck(cards) })
  const metadataPath = `/api/deckforge/metadata?${params.toString()}`
  const imagePath = `/media/deckforge.svg?${params.toString()}`
  const svg = renderDeckForgeSvg(cards)

  return (
    <section className="rounded-lg border border-slate-800 bg-slate-950/80 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-50">Deck Pass Preview</h2>
          <p className="mt-1 text-sm text-slate-400">{metadata.name}</p>
        </div>
        <a
          className="inline-flex h-9 items-center gap-2 rounded-md bg-slate-800 px-3 text-sm font-medium text-slate-50 hover:bg-slate-700"
          href={metadataPath}
          rel="noreferrer"
          target="_blank"
        >
          <ExternalLink className="size-4" />
          JSON
        </a>
      </div>
      <div
        className="mt-4 overflow-hidden rounded-lg border border-slate-800 bg-slate-900"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <div className="mt-3 grid gap-2 text-sm text-slate-300">
        <a className="truncate text-emerald-300 hover:underline" href={metadataPath} rel="noreferrer" target="_blank">
          {metadataPath}
        </a>
        <a className="truncate text-emerald-300 hover:underline" href={imagePath} rel="noreferrer" target="_blank">
          {imagePath}
        </a>
      </div>
    </section>
  )
}
