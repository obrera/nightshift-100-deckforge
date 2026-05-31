import { Hono } from 'hono'
import { serveStatic } from 'hono/bun'

import { DECKFORGE_BASE_URL } from '../src/deckforge/util/deckforge-cards'
import {
  createDeckForgeMetadata,
  deckForgeFromSearchParams,
  renderDeckForgeSvg,
} from '../src/deckforge/util/deckforge-render'

export const app = new Hono()

app.get('/health', (context) =>
  context.json({
    build: '100',
    name: 'DeckForge',
    ok: true,
    service: 'deckforge100',
  }),
)

app.get('/api/deckforge/metadata', (context) => {
  const deckPass = deckForgeFromSearchParams(new URL(context.req.url).searchParams)
  return context.json(
    createDeckForgeMetadata(deckPass.cards, getBaseUrl(context.req.url, context.req.header('x-forwarded-proto'))),
  )
})

app.get('/media/deckforge.svg', (context) => {
  const deckPass = deckForgeFromSearchParams(new URL(context.req.url).searchParams)
  return context.body(renderDeckForgeSvg(deckPass.cards), 200, {
    'Cache-Control': 'public, max-age=300',
    'Content-Type': 'image/svg+xml; charset=utf-8',
  })
})

app.use('/assets/*', serveStatic({ root: './dist' }))
app.use('/favicon.ico', serveStatic({ path: './dist/favicon.ico' }))
app.use('*', serveStatic({ path: './dist/index.html' }))

if (import.meta.main) {
  const port = Number(process.env.PORT ?? 3000)
  console.log(`DeckForge server listening on ${port}`)
  Bun.serve({ fetch: app.fetch, port })
}

function getBaseUrl(requestUrl: string, forwardedProto?: string) {
  if (process.env.PUBLIC_BASE_URL) return process.env.PUBLIC_BASE_URL.replace(/\/$/, '')
  const url = new URL(requestUrl)
  if (url.hostname === 'localhost' || url.hostname === '127.0.0.1') {
    return `${forwardedProto ?? url.protocol.replace(':', '')}://${url.host}`
  }
  return DECKFORGE_BASE_URL
}
