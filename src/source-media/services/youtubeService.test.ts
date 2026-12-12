import { youtubeService } from './youtubeService'

describe('youtubeService', () => {
  it('should return results when query is provided', async () => {
    const videos = await youtubeService.search('kriiispy')

    expect(videos).toBeDefined()
    expect(Array.isArray(videos)).toBe(true)
    expect(videos).toHaveLength(2)
  })

  it('should return results when videoId is provided', async () => {
    const videoResponse = await youtubeService.videos('pG0zn5Hvse8')

    expect(videoResponse).toBeDefined()
    expect(Array.isArray(videoResponse)).toBe(true)
    expect(videoResponse).toHaveLength(1)
  })
})
