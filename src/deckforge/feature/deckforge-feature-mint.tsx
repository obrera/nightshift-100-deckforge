import type { UiWalletAccount } from '@wallet-ui/react'

import type { SolanaClient } from '@/solana/data-access/solana-client'

import type { DeckAnalysis, ForgeCard } from '../util/deckforge-types'

import { useDeckforgeMint } from '../data-access/use-deckforge-mint'
import { DeckforgeUiMintPanel } from '../ui/deckforge-ui-mint-panel'

export function DeckforgeFeatureMint({
  account,
  analysis,
  cards,
  client,
}: {
  account?: UiWalletAccount
  analysis: DeckAnalysis
  cards: ForgeCard[]
  client: SolanaClient
}) {
  if (!account) {
    return <DeckforgeUiMintPanel analysis={analysis} cards={cards} isMinting={false} />
  }

  return <DeckforgeFeatureConnectedMint account={account} analysis={analysis} cards={cards} client={client} />
}

function DeckforgeFeatureConnectedMint({
  account,
  analysis,
  cards,
  client,
}: {
  account: UiWalletAccount
  analysis: DeckAnalysis
  cards: ForgeCard[]
  client: SolanaClient
}) {
  const mint = useDeckforgeMint({ account, client })

  return (
    <DeckforgeUiMintPanel
      account={account}
      analysis={analysis}
      cards={cards}
      isMinting={mint.isMinting}
      mintDeckPass={mint.mintDeckPass}
    />
  )
}
