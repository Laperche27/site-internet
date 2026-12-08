import { useEffect, useState } from 'react'

export function useClock(active: boolean, stopAt: number | null = null) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    if (!active) return
    const refresh = () => setNow(Date.now())
    refresh()
    if (stopAt !== null && Date.now() >= stopAt) return
    const timer = window.setInterval(() => {
      refresh()
      if (stopAt !== null && Date.now() >= stopAt) window.clearInterval(timer)
    }, 250)
    return () => window.clearInterval(timer)
  }, [active, stopAt])
  return active ? now : Date.now()
}

export function formatTime(seconds: number) {
  return Math.floor(seconds / 60).toString().padStart(2, '0') + ':' + (seconds % 60).toString().padStart(2, '0')
}
