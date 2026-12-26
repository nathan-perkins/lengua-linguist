import { useParams } from '@tanstack/react-router'
import { usePlayer } from '../hooks/usePlayer'
import LoopSequenceManager from '../components/LoopSequenceManager'
import YouTubeVideo from '../components/YouTubeVideo'
import Recorder from '../components/Recorder'
import ControlPanel from '../components/ControlPanel'
import { createYouTubeUrl } from '../utils/createYouTubeUrl'
import '../css/Workspace.css'

export default function Workspace() {
  const { videoId } = useParams({ from: '/app/workspace/$videoId' })
  const youtubeUrl = createYouTubeUrl(videoId)
  const player = usePlayer(youtubeUrl)
  const viewingLoop = player.state.activeLoops.find((loop) => loop.isCurrent && loop.end !== null)

  return (
    <div className={`workspace${player.state.isActiveLoop ? ' active' : ''}`}>
      <div className="mobile-slider">
        <div className="mobile-slide">
          <YouTubeVideo player={player} />
        </div>
        {player.state.isActiveLoop && (
          <div className="mobile-slide">
            <LoopSequenceManager player={player} />
            {!!viewingLoop && <Recorder player={player} />}
          </div>
        )}
      </div>
      <ControlPanel player={player} />
    </div>
  )
}
