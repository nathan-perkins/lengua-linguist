import { useEffect } from 'react'
import { IconMicrophone, IconSquareFilled, IconXFilled } from '@tabler/icons-react'
import type { Player } from '../types'
import { useRecorder } from '../hooks/useRecorder'
import '../css/Recorder.css'

type RecorderProps = {
  player: Player
}

export default function Recorder({ player }: RecorderProps) {
  const recorder = useRecorder(player)

  useEffect(() => {
    const keyDown = async (e: KeyboardEvent) => {
      if (e.key === 'F12') return

      e.preventDefault()

      if (e.code === 'KeyR') {
        if (recorder?.isRecording) {
          recorder.stop()
        } else {
          await recorder?.start()
        }
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => void keyDown(e)

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [recorder?.isRecording, recorder?.start, recorder?.stop])

  const loop = player.state.activeLoops.find((loop) => loop.isCurrent && loop.end !== null)

  if (!recorder || !loop) return

  return (
    <div className="recorder">
      {loop.recordedUrl ? (
        <div className="recording-container">
          <audio controls src={loop.recordedUrl} />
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
