import { useRef, useState } from 'react'
import type { Player, Recorder } from '../types'

export function useRecorder(player: Player) {
  const [isRecording, setIsRecording] = useState(false)

  const mediaStream = useRef<MediaStream>(null)
  const mediaRecorder = useRef<MediaRecorder>(null)
  const chunks = useRef<Blob[]>([])

  const loop = player.state.activeLoops.find((loop) => loop.isCurrent && loop.end !== null)
  if (!loop) return

  const start = async () => {
    try {
      chunks.current = []
      setIsRecording(true)
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      mediaStream.current = stream
      mediaRecorder.current = new MediaRecorder(stream)

      mediaRecorder.current.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.current.push(e.data)
      }

      mediaRecorder.current.onstop = () => {
        const recordedBlob = new Blob(chunks.current, { type: 'audio/webm' })
        const reader = new FileReader()
        reader.onloadend = () => {
          const data = reader.result as string
          player.handlers.handleUpdateRecording(loop.id, data)
        }
        reader.readAsDataURL(recordedBlob)

        if (mediaStream.current) {
          mediaStream.current.getTracks().forEach((track) => track.stop())
          mediaStream.current = null
        }
      }

      mediaRecorder.current.start()
    } catch (error) {
      console.error('Error accessing microphone:', error)
      setIsRecording(false)
    }
  }

  const stop = () => {
    setIsRecording(false)
    if (mediaRecorder.current && mediaRecorder.current.state === 'recording') {
      mediaRecorder.current.stop()
    }
  }

  const clear = () => {
    if (loop.recordedUrl !== null) {
      player.handlers.handleUpdateRecording(loop.id, null)
      chunks.current = []
    }
  }

  return { isRecording, start, stop, clear } satisfies Recorder
}
