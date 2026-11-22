import { useEffect } from 'react'
import { IconMicrophone, IconSquareFilled, IconXFilled } from '@tabler/icons-react'
import type { Player } from '../types'
import { useRecorder } from '../hooks/useRecorder'
import '../css/Recorder.css'

type RecorderProps = {
  player: Player
}

export default function Recorder({ player }: RecorderProps) {
  const segment = player.state.activeLoops.find((loop) => loop.isCurrent && !loop.isPending)
  const segmentKey = `rec:${segment?.id}`
  const recorder = useRecorder(segmentKey)

  useEffect(() => {
    const keyDown = async (e: KeyboardEvent) => {
      if (e.key === 'F12') return

      e.preventDefault()

      if (e.code === 'KeyR') {
        if (recorder.isRecording) {
          recorder.stop()
        } else {
          await recorder.start()
        }
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => void keyDown(e)

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [recorder.isRecording])

  if (!segment) return

  return (
    <div className="recorder">
      {recorder.recordedUrl ? (
        <div className="recording-container">
          <audio controls src={recorder.recordedUrl} />
          <button className="icon-btn" onClick={recorder.clear}>
            <IconXFilled className="icon" />
          </button>
        </div>
      ) : (
        <div className="recorder-control-btns">
          {recorder.isRecording ? (
            <button className="icon-btn" onClick={recorder.stop}>
              <IconSquareFilled className="icon" />
            </button>
          ) : (
            <button className="icon-btn" onClick={() => void recorder.start()}>
              <IconMicrophone className="icon" />
            </button>
          )}
        </div>
      )}
    </div>
  )
}
