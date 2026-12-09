import {
  IconPlayerPlayFilled,
  IconPlayerPauseFilled,
  IconPlayerSkipForwardFilled,
  IconPlayerSkipBackFilled,
  IconRepeat
} from '@tabler/icons-react'
import type { Player } from '../types'
import Timeline from './Timeline'
import TimelineLoop from './TimelineLoop'
import { format } from '../utils/formatTime'
import '../css/ControlPanel.css'

type ControlPanelProps = {
  player: Player
}

export default function ControlPanel({ player: { state, handlers } }: ControlPanelProps) {
  const popoverId = 'playback-panel'

  return (
    <div className="control-panel">
      <div className="timeline-container">
        <Timeline state={state} />
        {state.isActiveLoop &&
          state.activeLoops.map((loop) => (
            <TimelineLoop key={loop.id} loop={loop} videoDuration={state.duration} />
          ))}
      </div>
      <div className="control-icons">
        <button className="icon-btn" onClick={handlers.handleLoopBackwardStep}>
          <IconPlayerSkipBackFilled className="icon" />
        </button>
        <button className="icon-btn" onClick={handlers.handlePlayPause}>
          {state.playing ? (
            <IconPlayerPauseFilled className="icon" />
          ) : (
            <IconPlayerPlayFilled className="icon" />
          )}
        </button>
        <button className="icon-btn" onClick={handlers.handleLoopForwardStep}>
          <IconPlayerSkipForwardFilled className="icon" />
        </button>
        <span>{format(state.playedSeconds)}</span>
        <button className="playback-btn" popoverTarget={popoverId}>
          {state.playbackRate.toFixed(1)}
        </button>
        <button
          className={`icon-btn loop-control-btn ${state.isActiveLoop ? 'active' : ''}`}
          onClick={handlers.handleToggleLoops}
        >
          <IconRepeat className="icon" />
        </button>
      </div>

      <div id={popoverId} popover="auto" className="popover">
        <span>stage</span>
      </div>
    </div>
  )
}
