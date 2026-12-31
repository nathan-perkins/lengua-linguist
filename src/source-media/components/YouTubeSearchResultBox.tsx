import { Link } from '@tanstack/react-router'
import type { YouTubeVideo } from '../schemas'
import '../css/YouTubeSearchResultBox.css'

type VideoOptionProps = {
  result: YouTubeVideo
}

export default function YouTubeSearchResultBox({ result }: VideoOptionProps) {
  const languageName = new Intl.DisplayNames(['en'], { type: 'language' })
  const language = languageName.of(result.snippet.defaultLanguage)

  return (
    <Link
      to="/app/workspace/$videoId"
      params={{ videoId: result.id }}
      className="youtube-search-result-btn"
    >
      <div className="youtube-results-container">
        <img
          src={result.snippet.thumbnails.medium.url}
          alt={result.snippet.title}
          className="thumbnail"
        />
        <div className="info">
          <h3 className="video-title">{result.snippet.title}</h3>
          <div className="mobile-flex">
            <p>{result.snippet.channelTitle}</p>
            <span className="tag">{language?.trim() ? language : null}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
