export type TimelineLoop = {
  id: string
  sequence: number
  title: string
  start: number
  end: number | null
  recordedUrl: string | null
  isRecorded: boolean
  isCurrent: boolean
  isPending: boolean
}

export type PlayerState = {
  src: string
  pip: boolean
  playing: boolean
  controls: boolean
  light: boolean
  volume: number
  muted: boolean
  played: number
  loaded: number
  duration: number
  playbackRate: number
  loop: boolean
  seeking: boolean
  loadedSeconds: number
  playedSeconds: number
  isActiveLoop: boolean
  activeLoops: Array<TimelineLoop>
  undoStack: Array<Array<TimelineLoop>>
  redoStack: Array<Array<TimelineLoop>>
}

export type PlayerHandlers = {
  handlePlay: () => void
  handlePause: () => void
  handlePlayPause: () => void
  handleForward: () => void
  handleBackward: () => void
  handleTimeUpdate: () => void
  handleDurationChange: () => void
  handleSeeked: () => void
  handleIncreasePlaybackSpeed: () => void
  handleDecreasePlaybackSpeed: () => void
  handleSetPlaybackSpeed: (speed: number) => void
  handleToggleLoops: () => void
  handleSelectLoop: (selectedLoop: TimelineLoop) => void
  handleLoopBackwardStep: () => void
  handleLoopForwardStep: () => void
  handleJumpToFirst: () => void
  handleJumpToLatest: () => void
  handleNewLoop: () => void
  handleMergeLoop: () => void
  handleUndo: () => void
  handleRedo: () => void
  handleUpdateRecording: (loopId: string, recordedUrl: string | null) => void
}

export type Player = {
  setPlayerRef: (node: HTMLVideoElement) => void
  state: PlayerState
  handlers: PlayerHandlers
}

export type Recorder = {
  isRecording: boolean
  start: () => Promise<void>
  stop: () => void
  clear: () => void
}
