import { http, HttpResponse } from 'msw'
import { mockVideoResponse } from './mocks'

export const handlers = [
  http.get('/api/youtube/search', ({ request }) => {
    const url = new URL(request.url)
    const searchQuery = url.searchParams.get('q')?.trim()

    if (!searchQuery) return HttpResponse.json({ error: 'Missing query param q' }, { status: 400 })

    return HttpResponse.json(mockVideoResponse)
  }),

  http.get('/api/youtube/videos', ({ request }) => {
    const url = new URL(request.url)
    const idQuery = url.searchParams.get('id')

    if (!idQuery) return HttpResponse.json({ error: 'Missing query param id' }, { status: 400 })

    const ids = idQuery.split(',')
    const items = mockVideoResponse.items.filter((video) => ids.includes(video.id))

    return HttpResponse.json({ ...mockVideoResponse, items })
  })
]
