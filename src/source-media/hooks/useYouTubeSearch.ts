import { useQuery } from '@tanstack/react-query'
import type { QueryStatus } from '../types'
import { mediaQueryOptions } from '../queries'

export function useYouTubeSearch(rawQuery: string) {
  const input = rawQuery.trim()
  const status: QueryStatus = input ? 'active' : 'idle'

  const {
    data: results = [],
    isSuccess,
    isLoading,
    isError,
    error
  } = useQuery(mediaQueryOptions.search(input, status))

  return {
    results,
    isSuccess,
    isLoading,
    isError,
    error
  }
}
