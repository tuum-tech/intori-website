import type { MetroPageProps } from './publicPicksView'
import type { GuideCampaign } from './appLinks'

export function outingDiscovery({ metro, days }: Pick<MetroPageProps, 'metro' | 'days'>) {
  const { slug, name } = metro
  if ((slug !== 'wilmington' && slug !== 'atlanta') || !days.length) return null
  const campaign: GuideCampaign = slug === 'wilmington'
    ? { web: 'family_wilmington', appStore: 'family-wilmington' }
    : { web: 'family_atlanta', appStore: 'family-atlanta' }
  // Use the page's live, local-date groups. Never invent a day, price or reservation status.
  const weekend = days.filter(day => day.weekday === 'Saturday' || day.weekday === 'Sunday')
  return {
    weekend,
    invitation: {
      title: `Find more things to do with kids near ${name}`,
      body: 'Use intori on iPhone or the web to find nearby outings. Get a short list based on your family’s interests and choose what to add to your calendar. Try it free for 21 days, no card needed.',
      campaign,
    },
  }
}
