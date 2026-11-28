import {
  IconArrowBackUp,
  IconArrowForwardUp,
  IconArrowMerge,
  IconPlus,
  IconWaveform
} from '@tabler/icons-react'
import type { Player } from '../types'
import '../css/LoopSequenceManager.css'

type LoopSequenceManagerProps = {
  player: Player
}

export default function LoopSequenceManager({ player }: LoopSequenceManagerProps) {
  const loopCount = player.state.activeLoops.length
  const isEmpty = (stack: Array<any>) => stack.length === 0

  return (
    <div className="loop-sequence-manager">
      <div className="sequence-header">
        <span>Loop sequence</span>
        <button type="button" className="add-loop-btn" onClick={player.handlers.handleNewLoop}>
          <IconPlus />
        </button>
        <button
          type="button"
          className="merge-loops-btn"
          disabled={loopCount < 2}
          onClick={player.handlers.handleMergeLoop}
        >
          <IconArrowMerge />
        </button>
        <button
          type="button"
          className="undo-loop-btn"
          disabled={isEmpty(player.state.undoStack)}
          onClick={player.handlers.handleUndo}
        >
          <IconArrowBackUp />
        </button>
        <button
          type="button"
          className="redo-loop-btn"
          disabled={isEmpty(player.state.redoStack)}
          onClick={player.handlers.handleRedo}
        >
          <IconArrowForwardUp />
        </button>
      </div>
      <div className="sequence-list">
        {player.state.isActiveLoop &&
          player.state.activeLoops.map((loop) => {
            if (loop.isPending) return

            return (
              <button
                className={`loop-entry${loop.isCurrent ? ' current' : ''}`}
                onClick={() => player.handlers.handleSelectLoop(loop)}
              >
                <span>{`${loop.start.toFixed(2)}s - ${loop.end!.toFixed(2)}s`}</span>
                <p>{loop.title}</p>
                {loop.isRecorded && <IconWaveform className="waveform-icon" />}
              </button>
            )
          })}
      </div>
    </div>
  )
}
