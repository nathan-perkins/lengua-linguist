import type { PlayerState } from '../types'

export const getCurrent = (state: PlayerState) => {
  const index = state.activeLoops.findIndex((loop) => loop.isCurrent)
  return { index, loop: state.activeLoops[index] }
}

export const selectLoop = (state: PlayerState, target: number): PlayerState => ({
  ...state,
  activeLoops: state.activeLoops.map((loop, index) => ({ ...loop, isCurrent: index === target }))
})

export const stepBackward = (state: PlayerState): PlayerState => {
  const { index, loop } = getCurrent(state)
  if (!loop || !index || index <= 0) return state

  return selectLoop(state, index - 1)
}

export const stepForward = (state: PlayerState): PlayerState => {
  const { index, loop } = getCurrent(state)
  if (!loop || loop.isPending) return state

  if (index !== state.activeLoops.length - 1) return selectLoop(state, index + 1)

  const staged = undoStack.add(state)

  if (staged.redoStack.length > 0) staged.redoStack = []

  const nextSequence = Math.max(...state.activeLoops.map((loop) => loop.sequence)) + 1

  return {
    ...staged,
    activeLoops: [
      ...state.activeLoops.map((loop) => ({ ...loop, isCurrent: false })),
      {
        id: crypto.randomUUID(),
        sequence: nextSequence,
        title: `Loop ${nextSequence}`,
        start: loop.end!,
        end: null,
        recordedUrl: null,
        isRecorded: false,
        isCurrent: true,
        isPending: true
      }
    ]
  }
}

export const mergeLoop = (state: PlayerState): PlayerState => {
  const { index, loop } = getCurrent(state)
  if (index <= 0) return state

  const staged = undoStack.add(state)

  if (staged.redoStack.length > 0) staged.redoStack = []

  const previous = state.activeLoops[index - 1]
  const merged = {
    ...previous,
    end: loop.end,
    isCurrent: true
  }

  return {
    ...staged,
    activeLoops: [
      ...state.activeLoops.slice(0, index - 1),
      merged,
      ...state.activeLoops.slice(index + 1)
    ]
  }
}

export const jumpToFirst = (state: PlayerState) => selectLoop(state, 0)
export const jumpToLatest = (state: PlayerState) => selectLoop(state, state.activeLoops.length - 1)

export const undo = (state: PlayerState): PlayerState => {
  const staged = redoStack.add(state)
  const undone = { ...staged, activeLoops: staged.undoStack.at(-1) ?? staged.activeLoops }
  return undoStack.remove(undone)
}

export const redo = (state: PlayerState): PlayerState => {
  const staged = undoStack.add(state)
  const redone = { ...staged, activeLoops: staged.redoStack.at(-1) ?? staged.activeLoops }
  return redoStack.remove(redone)
}

const undoStack = {
  add: (state: PlayerState) => {
    return { ...state, undoStack: [...state.undoStack, state.activeLoops] }
  },

  remove: (state: PlayerState) => {
    return { ...state, undoStack: state.undoStack.slice(0, -1) }
  }
}

const redoStack = {
  add: (state: PlayerState) => {
    return { ...state, redoStack: [...state.redoStack, state.activeLoops] }
  },

  remove: (state: PlayerState) => {
    return { ...state, redoStack: state.redoStack.slice(0, -1) }
  },

  clear: (state: PlayerState) => {
    return { ...state, redoStack: [] }
  }
}
