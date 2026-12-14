import search from './search'
import * as youtubeClient from './_lib/_youtubeClient'
import { mockSearchResponse, mockVideoResponse } from '../../mocks/mocks'

describe('search endpoint', () => {
  const apiUrl = process.env.YOUTUBE_DATA_API_URL

  it('returns video list response', async () => {
    const fetchSpy = vi
      .spyOn(youtubeClient, 'youtubeFetch')
      .mockResolvedValueOnce(mockSearchResponse)
      .mockResolvedValueOnce(mockVideoResponse)

    const request = new Request(`${apiUrl}/api/youtube/search?q=kriiispy`)
    const response = await search.fetch(request)

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({
      kind: 'youtube#videoListResponse',
      items: mockVideoResponse.items
    })

    expect(fetchSpy).toHaveBeenCalledTimes(2)
    expect(fetchSpy).toHaveBeenNthCalledWith(1, '/search', {
      q: 'kriiispy',
      part: 'snippet',
      type: 'video',
      maxResults: '10'
    })
    expect(fetchSpy).toHaveBeenNthCalledWith(2, '/videos', {
      id: 'pG0zn5Hvse8,JmgBtUM5opI',
      part: 'snippet'
    })
  })
})
