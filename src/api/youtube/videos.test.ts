import videos from './videos'
import * as youtubeClient from './_lib/_youtubeClient'
import { mockVideoResponse } from '../../mocks/mocks'

describe('videos endpoint', () => {
  const apiUrl = process.env.YOUTUBE_DATA_API_URL

  it('returns video list response', async () => {
    const fetchSpy = vi.spyOn(youtubeClient, 'youtubeFetch').mockResolvedValue(mockVideoResponse)

    const request = new Request(`${apiUrl}/api/youtube/videos?id=pG0zn5Hvse8,JmgBtUM5opI`)
    const response = await videos.fetch(request)

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({
      kind: 'youtube#videoListResponse',
      items: mockVideoResponse.items
    })

    expect(fetchSpy).toHaveBeenCalledOnce()
    expect(fetchSpy).toHaveBeenCalledWith('/videos', {
      id: 'pG0zn5Hvse8,JmgBtUM5opI',
      part: 'snippet'
    })
  })
})
