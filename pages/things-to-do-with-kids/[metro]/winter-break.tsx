import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from 'next'
import Link from 'next/link'

import { PicksCta, PicksShell, picksStyles as styles } from '@/components/Picks'
import { DEFAULT_PICKS_TIME_ZONE, localDateIn, PICKS_BASE_PATH, PICKS_REVALIDATE_SECONDS, metroPath } from '@/lib/publicPicks'
import { SeoHead } from '@/lib/seo'
import { WINTER_GUIDES, currentWinterGroups, isWinterGuideSlug, winterGuidePath } from '@/lib/winterGuides'
import { WINTER_END } from '@/lib/raleighGuides'

// Winter break guides for metros other than Raleigh–Durham, which has its own
// page at raleigh-durham/winter-break (a static route wins over this one).
// Each pick was checked on its organizer's page; a pick drops off after its
// last date, and the page says the edition has ended after WINTER_END.

type Params = { metro: string }

export const getStaticPaths: GetStaticPaths<Params> = async () => ({
  paths: Object.keys(WINTER_GUIDES).map(metro => ({ params: { metro } })),
  fallback: false,
})

export const getStaticProps: GetStaticProps<{ slug: string; today: string }, Params> = async ({ params }) => {
  const slug = params?.metro
  if (!isWinterGuideSlug(slug)) return { notFound: true }
  return {
    props: { slug, today: localDateIn(new Date(), DEFAULT_PICKS_TIME_ZONE) },
    revalidate: PICKS_REVALIDATE_SECONDS,
  }
}

export default function WinterBreakGuidePage({ slug, today }: InferGetStaticPropsType<typeof getStaticProps>) {
  if (!isWinterGuideSlug(slug)) return null
  const guide = WINTER_GUIDES[slug]
  const current = today <= WINTER_END
  const groups = currentWinterGroups(guide, today)

  return (
    <>
      <SeoHead
        title={`${guide.title} | intori`}
        description={guide.description}
        canonicalPath={winterGuidePath(slug)}
        ogImageAlt={`Winter break in ${guide.name}, a guide from intori`}
      />
      <PicksShell campaign={guide.campaign}>
        <div className={styles.layout}>
          <div className={styles.main}>
            <p className={styles.crumbs}>
              <Link href={PICKS_BASE_PATH}>All areas</Link> · <Link href={metroPath(slug)}>{guide.name}</Link>
            </p>
            <h1 className={styles.h1}>{guide.title}</h1>
            <p className={styles.lede}>December 19, 2026–January 3, 2027</p>
            {current && groups.length > 0 ? (
              <>
                <p className={styles.lede}>{guide.lede}</p>
                {guide.schoolLinks.length > 0 && (
                  <p className={styles.crumbs}>
                    Check your school’s dates.{' '}
                    {guide.schoolLinks.map((school, index) => (
                      <span key={school.url}>
                        {index > 0 ? ' · ' : null}
                        <a href={school.url}>{school.label}</a>
                      </span>
                    ))}
                  </p>
                )}
                {groups.map(group => (
                  <section key={group.heading} className={styles.guidePanel}>
                    <h2 className={styles.guideHeading}>{group.heading}</h2>
                    <ul className={styles.guideList}>
                      {group.picks.map(pick => (
                        <li key={pick.title} className={styles.guideItem}>
                          <h3>{pick.title}</h3>
                          <p>{pick.details}</p>
                          <p>{pick.note}</p>
                          <a href={pick.source} className={styles.guideLink}>Organizer details for {pick.title}</a>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
                <p className={styles.crumbs}><Link href={metroPath(slug)}>See this week’s {guide.name} picks</Link></p>
              </>
            ) : (
              <p className={styles.lede}>
                {current ? 'Find current outings and indoor options in our weekly guide.' : 'The 2026–27 edition has ended.'}
                {' '}<Link href={metroPath(slug)}>See current {guide.name} picks</Link>.
              </p>
            )}
            <PicksCta title="Get a short list for your family" body="Try intori free for 21 days. Choose which plans to add to your calendar." campaign={guide.campaign} />
          </div>
        </div>
      </PicksShell>
    </>
  )
}
