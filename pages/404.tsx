import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

import { PicksShell, picksStyles as styles } from '@/components/Picks'
import { PICKS_BASE_PATH, listingMetroFromPathname, metroPath, type PicksMetroInfo } from '@/lib/publicPicks'
import { SeoHead } from '@/lib/seo'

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
        <div className={styles.main}>
          <h1 className={styles.h1}>This page is unavailable</h1>
          <p className={styles.lede}>Looking for an outing? Find current picks and check their dates and details.</p>
          <nav aria-label="Current guides">
            {metro && (
              <p>
                <Link className={styles.guideLink} href={metroPath(metro.slug)} prefetch={false}>
                  Find current outings in {metro.name}
                </Link>
              </p>
            )}
            <p><Link className={styles.guideLink} href={PICKS_BASE_PATH}>Browse all areas</Link></p>
          </nav>
        </div>
      </PicksShell>
    </>
  )
}
