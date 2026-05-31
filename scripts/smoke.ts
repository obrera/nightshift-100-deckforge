import { app } from '../server/index'

const checks = [
  { contentType: 'application/json', path: '/health' },
  {
    contentType: 'application/json',
    path: '/api/deckforge/metadata?cards=aegis-squire,ward-smith,citadel-edict,spark-raider,cinder-loom,void-probe,bloom-engine,worldroot-colossus',
  },
  {
    contentType: 'image/svg+xml',
    path: '/media/deckforge.svg?cards=aegis-squire,ward-smith,citadel-edict,spark-raider,cinder-loom,void-probe,bloom-engine,worldroot-colossus',
  },
]

for (const check of checks) {
  const response = await app.fetch(new Request(`http://localhost:3000${check.path}`))
  if (!response.ok) {
    throw new Error(`${check.path} returned ${response.status}`)
  }
  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes(check.contentType)) {
    throw new Error(`${check.path} returned ${contentType}`)
  }
  const body = await response.text()
  if (!body.includes('DeckForge') && !body.includes('deckforge100')) {
    throw new Error(`${check.path} did not include DeckForge runtime content`)
  }
  console.log(`ok ${check.path}`)
}
