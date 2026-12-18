import { useEffect, useState } from 'react'
import type { DropInInfo } from '@/lib/publicPicksView'

// Render the same factual hours in HTML and on hydration. Check the clock
// again after a suspended tab wakes or the browser restores a saved page.
export function useDropIn(info: DropInInfo | null) {
  const [now, setNow] = useState(0)
  const until = info?.until
  const lastEntry = info?.lastEntry
  useEffect(() => {
    if (!until) return
    let timer: number | undefined
    const check = () => {
      window.clearTimeout(timer)
      const time = Date.now()
      setNow(time)
      const next = lastEntry && lastEntry > time ? lastEntry : until
      if (next > time) timer = window.setTimeout(check, next - time)
    }
    check()
    document.addEventListener('visibilitychange', check)
    window.addEventListener('pageshow', check)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', check)
      window.removeEventListener('pageshow', check)
    }
  }, [lastEntry, until])
  return { expired: !!until && now >= until, entryClosed: !!lastEntry && now >= lastEntry }
}
