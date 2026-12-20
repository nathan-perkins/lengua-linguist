import { parseLink } from './parseLink'

describe('parseLink', () => {
  it('extracts a video ID from a YouTube watch URL', () => {
    expect(parseLink('https://www.youtube.com/watch?v=pG0zn5Hvse8')).toEqual({
      isValid: true,
      link: {
        videoId: 'pG0zn5Hvse8'
      }
    })
  })
})
