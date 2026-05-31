import type { UiWalletAccount } from '@wallet-ui/react'

import { Hammer, Wallet } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

import { Button } from '@/core/ui/button'
import { SolanaUiAddress } from '@/solana/ui/solana-ui-address'
import { SolanaUiWalletDialog } from '@/solana/ui/solana-ui-wallet-dialog'

import type { DeckForgeMintResult } from '../data-access/use-deckforge-mint'
import type { DeckAnalysis, ForgeCard } from '../util/deckforge-types'

import { createDeckForgeMetadata } from '../util/deckforge-render'
import { encodeDeck } from '../util/deckforge-rules'

export function DeckforgeUiMintPanel({
  account,
  analysis,
  cards,
  isMinting,
  mintDeckPass,
}: {
  account?: UiWalletAccount
  analysis: DeckAnalysis
  cards: ForgeCard[]
  isMinting: boolean
  mintDeckPass?: (input: { metadataUri: string; name: string }) => Promise<DeckForgeMintResult>
}) {
  const [result, setResult] = useState<DeckForgeMintResult>()
  const metadata = createDeckForgeMetadata(cards)
  const metadataUri = `${window.location.origin}/api/deckforge/metadata?${new URLSearchParams({ cards: encodeDeck(cards) }).toString()}`

  return (
    <section className="rounded-lg border border-emerald-300/30 bg-emerald-950/20 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-50">Wallet-Signed Mint</h2>
          <p className="mt-1 text-sm text-slate-300">
            Connected wallet signs as payer, owner, and update authority. No server mint authority exists.
          </p>
        </div>
        <Wallet className="size-6 text-emerald-300" />
      </div>
      <div className="mt-4 rounded-md border border-slate-800 bg-slate-950 p-3 text-sm text-slate-300">
        {account ? (
          <SolanaUiAddress address={account.address} />
        ) : (
          'Connect a devnet wallet to construct the MPL Core transaction.'
        )}
      </div>
      <div className="mt-4">
        {account && mintDeckPass ? (
          <Button
            disabled={isMinting || analysis.issues.length > 0}
            onClick={async () => {
              try {
                const mintResult = await mintDeckPass({ metadataUri, name: metadata.name })
                setResult(mintResult)
                toast.success(`Mint submitted: ${mintResult.signature}`)
              } catch (error) {
                toast.error(error instanceof Error ? error.message : String(error))
              }
            }}
          >
            <Hammer className="size-4" />
            {isMinting ? 'Minting' : 'Mint Deck Pass'}
          </Button>
        ) : (
          <SolanaUiWalletDialog />
        )}
      </div>
      {result ? (
        <dl className="mt-4 grid gap-2 rounded-md border border-slate-800 bg-slate-950 p-3 text-sm">
          {Object.entries(result).map(([key, value]) => (
            <div className="min-w-0" key={key}>
              <dt className="text-xs text-slate-500 uppercase">{key}</dt>
              <dd className="truncate text-slate-100">{value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </section>
  )
}
