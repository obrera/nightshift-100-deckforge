import { ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

import { Button } from '@/core/ui/button'
import { Input } from '@/core/ui/input'

import type { DeckForgeVerification } from '../data-access/use-deckforge-verifier'

export function DeckforgeUiVerifierPanel({
  isChecking,
  verify,
}: {
  isChecking: boolean
  verify: (input: { assetAddress: string; signature: string }) => Promise<DeckForgeVerification>
}) {
  const [assetAddress, setAssetAddress] = useState('')
  const [signature, setSignature] = useState('')
  const [result, setResult] = useState<DeckForgeVerification>()

  return (
    <section className="rounded-lg border border-slate-800 bg-slate-950/80 p-4">
      <div className="flex items-center gap-2">
        <ShieldCheck className="size-5 text-emerald-300" />
        <h2 className="text-lg font-semibold text-slate-50">Asset / Signature Verifier</h2>
      </div>
      <div className="mt-4 grid gap-3">
        <Input
          className="border-slate-800 bg-slate-900"
          onChange={(event) => setAssetAddress(event.target.value)}
          placeholder="MPL Core asset address"
          value={assetAddress}
        />
        <Input
          className="border-slate-800 bg-slate-900"
          onChange={(event) => setSignature(event.target.value)}
          placeholder="Transaction signature"
          value={signature}
        />
        <Button
          disabled={isChecking || (!assetAddress.trim() && !signature.trim())}
          onClick={async () => {
            try {
              setResult(await verify({ assetAddress, signature }))
            } catch (error) {
              toast.error(error instanceof Error ? error.message : String(error))
            }
          }}
        >
          Verify
        </Button>
      </div>
      {result ? (
        <dl className="mt-4 grid gap-2 rounded-md border border-slate-800 bg-slate-900 p-3 text-sm">
          {Object.entries(result).map(([key, value]) => (
            <div className="min-w-0" key={key}>
              <dt className="text-xs text-slate-500 uppercase">{key}</dt>
              <dd className="truncate text-slate-200">{value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </section>
  )
}
