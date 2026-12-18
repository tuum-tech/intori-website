import type { GetServerSideProps } from 'next'
import { currentPicks, fetchPicksWeek, listingPath, parseListingParam } from './publicPicks'
import { buildListingPageProps, type ListingPageProps } from './publicPicksView'

// Only the reviewed paths opt out of ISR. A first visit after closing must
// not serve yesterday's successful page while it regenerates. Reuse the
// cached metro feed. A fresh cancellation or expiry returns the normal 404.
export const dropInListing: GetServerSideProps<ListingPageProps> = async ({ resolvedUrl, res }) => {
  res.setHeader('Cache-Control', 'private, no-store')
  const listing = parseListingParam(resolvedUrl.split('?')[0].split('/').pop())
  if (!listing) return { notFound: true }
  const week = await fetchPicksWeek('atlanta')
  if (!week) return { notFound: true }
  const now = new Date()
  const current = currentPicks(week.items, now)
  const item = current.find(i => i.id === listing.id)
  if (!item || (item.startIso && Date.parse(item.startIso) <= +now && !item.dropIn)) return { notFound: true }
  if (item.slug !== listing.slug) return { redirect: { destination: listingPath('atlanta', item), permanent: false } }
  return { props: buildListingPageProps(week, item, current) }
}
