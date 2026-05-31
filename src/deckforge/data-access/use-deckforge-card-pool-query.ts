import { useQuery } from '@tanstack/react-query'

import { DECKFORGE_CARDS } from '../util/deckforge-cards'

export function useDeckforgeCardPoolQuery() {
  return useQuery({
    queryFn: async () => DECKFORGE_CARDS,
    queryKey: ['deckforge', 'card-pool'],
    staleTime: Number.POSITIVE_INFINITY,
  })
}
