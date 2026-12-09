import { useRef } from 'react'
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
import { getRange } from '../utils/getRange'
import '../css/ControlPanel.css'

type ControlPanelProps = {
  player: Player
}

export default function ControlPanel({ player: { state, handlers } }: ControlPanelProps) {
  const popoverRef = useRef<HTMLDivElement>(null)
  const playbackValues = getRange(0.1, 2.1, 0.1)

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
        <button className="playback-btn" popoverTarget={popoverRef.current?.id}>
          {`Playback speed: ${state.playbackRate.toFixed(1)}`}
        </button>
        <button
          className={`icon-btn loop-control-btn ${state.isActiveLoop ? 'active' : ''}`}
          onClick={handlers.handleToggleLoops}
        >
          <IconRepeat className="icon" />
        </button>
      </div>

      <div ref={popoverRef} id="playback-popover" popover="auto" className="popover">
        <ul className="playback-list">
          {playbackValues.map((value) => (
            <li className="playback-value" key={value}>
              <button
                onClick={() => handlers.handleSetPlaybackSpeed(value)}
                onDoubleClick={() => popoverRef.current?.hidePopover()}
              >
                {value.toFixed(1)}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
