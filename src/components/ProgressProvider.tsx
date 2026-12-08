import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { loadProgress, saveProgress } from '../lib/storage'
import type { Progress } from '../lib/storage'

type Update = (previous: Progress) => Progress
type Issue = ReturnType<typeof loadProgress>['issue']

const ProgressContext = createContext<{
  progress: Progress
  issue: Issue
  update: (apply: Update, message?: string) => boolean
  notice: string
} | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(loadProgress)
  const [progress, setProgress] = useState(initial.progress)
  const [issue, setIssue] = useState(initial.issue)
  const [notice, setNotice] = useState('')
  const current = useRef(initial.progress)
  const timeout = useRef<number | undefined>(undefined)

  const update = useCallback((apply: Update, message = 'Progression enregistrée') => {
    const next = apply(current.current)
    current.current = next
    setProgress(next)
    const saved = saveProgress(next)
    setIssue(saved ? null : 'unavailable')
    window.clearTimeout(timeout.current)
    setNotice(saved ? message : '')
    if (saved && message) timeout.current = window.setTimeout(() => setNotice(''), 2400)
    return saved
  }, [])

  useEffect(() => () => window.clearTimeout(timeout.current), [])
  useEffect(() => {
    document.documentElement.dataset.theme = progress.theme
  }, [progress.theme])

  return <ProgressContext.Provider value={{ progress, issue, update, notice }}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (!context) throw new Error('ProgressProvider is missing')
  return context
}
