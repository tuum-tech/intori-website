import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

import { PicksShell, picksStyles } from '@/components/Picks'
import { PICKS_BASE_PATH, listingMetroFromPathname, metroPath, type PicksMetroInfo } from '@/lib/publicPicks'
import { SeoHead } from '@/lib/seo'
import styles from './404.module.css'
import home from './index.module.css'

function OutingMap() {
  return (
    <svg className={styles.map} viewBox="0 0 184 112" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <g strokeWidth="2.2">
        <path d="M20 86 35 45l39-12 41 13 34-10 17 51-44 14-51-11-51 12Z" fill="var(--outings-tint)" stroke="none" />
        <path d="M18 91 32 40l41-12 39 13 37-11 17 50-45 13-50-12Z" fill="var(--card)" />
        <path d="M73 28 71 81l50 12-9-52Z" fill="var(--outings-tint)" />
        <path d="M22 76 48 70l23 11-53 10ZM148 58l10 1 7 20-30 9Z" fill="var(--spark)" stroke="none" />
        <path d="M39 59c13 13 21-14 39-8 19 6-10 19 10 23 11 2 16-8 27-9" strokeDasharray="3 5" />
        <circle cx="39" cy="59" r="4" fill="var(--ink)" />
        <path d="M115 65c-5-8-23-23-23-38a23 23 0 0 1 46 0c0 15-18 30-23 38Z" fill="var(--ink)" />
        <path d="M115 39c-3-3-12-8-12-15 0-7 9-10 12-3 4-7 13-4 13 3 0 7-10 12-13 15Z" stroke="none" fill="var(--ground)" />
        <path d="m142 12 4-5m1 13 8-1M82 12l-5-4M15 52l-6-2m6 10-7 3" />
      </g>
    </svg>
  )
}

export default function NotFoundPage() {
  const { asPath } = useRouter()
  const [metro, setMetro] = useState<PicksMetroInfo | null>(null)

  // Next serves one static 404 for every URL. Keep the directory in the HTML,
  // then read the actual pathname on load and after client-side navigation.
  useEffect(() => {
    setMetro(listingMetroFromPathname(window.location.pathname))
  }, [asPath])

  return (
    <>
      <SeoHead title="Page unavailable | intori" robots="noindex,follow" />
      <PicksShell>
        <div className={styles.recovery}>
          <OutingMap />
          <h1 className={picksStyles.h1}>{metro ? 'Let’s find another outing' : 'We couldn’t find this page'}</h1>
          <p className={styles.description}>
            {metro
              ? 'This event may have ended, or its listing may have changed.'
              : 'This link may be out of date. Looking for something to do with the kids this week?'}
          </p>
          <nav aria-label="Current guides" className={styles.actions}>
            {metro && (
              <Link className={`${home.btnPrimary} ${styles.primary}`} href={metroPath(metro.slug)} prefetch={false}>
                See more events in {metro.name}
                <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 10h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
            )}
            <Link className={metro ? styles.secondary : `${home.btnPrimary} ${styles.primary}`} href={PICKS_BASE_PATH} prefetch={false}>
              Browse all areas
            </Link>
          </nav>
        </div>
      </PicksShell>
    </>
  )
}
