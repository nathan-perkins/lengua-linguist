import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { youtubeService } from '../services/youtubeService'
import { renderHook, waitFor } from '@testing-library/react'
import { useYouTubeSearch } from './useYouTubeSearch'
import type { ReactNode } from 'react'

describe('useYouTubeSearch', () => {
  const createWrapper = (queryClient = new QueryClient()) => {
    return ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    )
  }

  const search = vi.spyOn(youtubeService, 'search').mockResolvedValue([])

  afterAll(() => search.mockRestore())

  it('should enable search when query is provided', async () => {
    const { result } = renderHook(() => useYouTubeSearch('  cats  '), {
      wrapper: createWrapper()
    })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(search).toHaveBeenCalledOnce()
    expect(search).toHaveBeenCalledWith('cats')
    expect(result.current.results).toBeDefined()
  })

  it('should disable search when no query is provided', () => {
    const client = new QueryClient()

    renderHook(() => useYouTubeSearch(' '), {
      wrapper: createWrapper(client)
    })

    expect(search).not.toHaveBeenCalled()
    expect(
      client
        .getQueryCache()
        .find({
          queryKey: ['youtube-search', ''],
          exact: true
        })
        ?.isActive()
    ).toBe(false)
  })
})
