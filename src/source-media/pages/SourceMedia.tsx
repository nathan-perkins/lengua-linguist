import { useEffect } from 'react'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { useYouTubeSearch } from '../hooks/useYouTubeSearch'
import { useYouTubeVideo } from '../hooks/useYouTubeVideo'
import QueryForm from '../components/QueryForm'
import YouTubeSearchResultBox from '../components/YouTubeSearchResultBox'
import { parseLink } from '../utils/parseLink'
import { FadeLoader } from 'react-spinners'
import '../css/SourceMedia.css'

export default function SourceMedia() {
  const { q } = useSearch({ from: '/app/media' })
  const navigate = useNavigate({ from: '/app/media' })

  const { isValid, link } = parseLink(q)
  useEffect(() => {
    if (!isValid || !link.videoId) return

    const handleNavigation = async () => {
      await navigate({ to: '/app/media', search: { q: '' }, replace: true })
      await navigate({ to: '/app/workspace/$videoId', params: { videoId: link.videoId } })
    }

    void handleNavigation()
  }, [isValid, link.videoId, navigate])

  const search = useYouTubeSearch(!isValid ? q : link.videoId)
  const previousVideoId = localStorage.getItem('LL_VIDEO')
  const video = useYouTubeVideo([previousVideoId || ''])

  const handleSearchSubmit = (newQuery: string) => {
    void navigate({
      search: (prev) => ({ ...prev, q: newQuery })
    })
  }

  if (search.isError) throw new Error(String(search.error))
  if (video.isError) throw new Error(String(video.error))

  return (
    <div className="source-media">
      <QueryForm initialQuery={q} handleSubmit={handleSearchSubmit} />
      <div className="search-results-container">
        <p>
          {previousVideoId && !search.isLoading && search.results.length < 1
            ? 'Resume with previous video'
            : q || search.isLoading || search.results
              ? `Results for "${q}"`
              : null}
        </p>
        {search.isLoading && <FadeLoader color="var(--accent" />}
        {video.results && !search.isLoading && video.results.length > 0 && (
          <div className="video-results">
            {search.results.length < 1 &&
              video.results &&
              video.results.length > 0 &&
              video.results.map((result) => (
                <YouTubeSearchResultBox key={result.id} result={result} />
              ))}
            {search.results &&
              search.results.length > 0 &&
              search.results.map((result) => (
                <YouTubeSearchResultBox key={result.id} result={result} />
              ))}
          </div>
        )}
      </div>
    </div>
  )
}
