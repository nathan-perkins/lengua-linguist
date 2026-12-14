import type { YouTubeSearchResult, YouTubeVideo } from '../source-media/schemas'

const mockVideos = [
  {
    kind: 'youtube#video',
    id: 'pG0zn5Hvse8',
    title: 'Nu Disciples',
    description: 'First video for kriiispy search',
    channelTitle: 'KRIIISPY !',
    defaultLanguage: 'en'
  },
  {
    kind: 'youtube#video',
    id: 'JmgBtUM5opI',
    title: 'GODS TIMING',
    description: 'Second video for kriiispy search',
    channelTitle: 'KRIIISPY !',
    defaultLanguage: 'en'
  }
]

const searchItems = mockVideos.map((video) => toSearchResult(video))
const videoItems = mockVideos.map((video) => toVideo(video))

export const mockSearchResponse = {
  kind: 'youtube#searchListResponse',
  etag: 'mock-search-etag',
  pageInfo: { totalResults: searchItems.length, resultsPerPage: videoItems.length },
  items: searchItems
}

export const mockVideoResponse = {
  kind: 'youtube#videoListResponse',
  etag: 'mock-video-etag',
  pageInfo: { totalResults: videoItems.length, resultsPerPage: videoItems.length },
  items: videoItems
}

function toSearchResult(video: (typeof mockVideos)[number]) {
  return {
    kind: 'youtube#searchResult',
    id: { kind: video.kind, videoId: video.id },
    snippet: {
      title: video.title,
      description: video.description,
      channelTitle: video.channelTitle,
      thumbnails: {
        medium: {
          url: `https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`,
          width: 320,
          height: 180
        }
      }
    }
  } satisfies YouTubeSearchResult
}

function toVideo(video: (typeof mockVideos)[number]) {
  return {
    kind: 'youtube#video',
    id: video.id,
    snippet: {
      title: video.title,
      description: video.description,
      channelTitle: video.channelTitle,
      thumbnails: {
        medium: {
          url: `https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`,
          width: 320,
          height: 180
        }
      },
      defaultLanguage: video.defaultLanguage
    }
  } satisfies YouTubeVideo
}
