import { useEffect, useRef, useState } from 'react'
import type { Recorder } from '../types'

export function useRecorder(segmentKey: string) {
  const [isRecording, setIsRecording] = useState(false)
  const [recordedUrl, setRecordedUrl] = useState<string | null>(() =>
    sessionStorage.getItem(segmentKey)
  )

  const mediaStream = useRef<MediaStream>(null)
  const mediaRecorder = useRef<MediaRecorder>(null)
  const chunks = useRef<Blob[]>([])

  useEffect(() => {
    setIsRecording(false)
    chunks.current = []

    setRecordedUrl(sessionStorage.getItem(segmentKey))

    return () => {
      if (mediaRecorder.current?.state === 'recording') {
        mediaRecorder.current.stop()
      }
    }
  }, [segmentKey])

  const start = async () => {
    try {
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
          sessionStorage.setItem(segmentKey, data)
          setRecordedUrl(data)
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
    }
  }

  const stop = () => {
    setIsRecording(false)
    if (mediaRecorder.current && mediaRecorder.current.state === 'recording') {
      mediaRecorder.current.stop()
    }
  }

  const clear = () => {
    if (recordedUrl) {
      sessionStorage.removeItem(segmentKey)
      setRecordedUrl(null)
      chunks.current = []
    }
  }

  return { isRecording, recordedUrl, start, stop, clear } satisfies Recorder
}
