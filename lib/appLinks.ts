// Shared destinations for "open the app" calls-to-action.
//
// V2 (gate-open, 2026-06): the web app is the PRIMARY entry point. The World App
// mini-app is a secondary path; the Farcaster frame is legacy/test only.
export const APP_URL = 'https://app.intori.co'

// App Store
//
// FILL FROM APP STORE CONNECT BEFORE MERGING. These two constants are the only
// place either value lives. Every App Store link on the site, the desktop QR
// code and the Smart App Banner are built from them.
//
//   APP_STORE_ID                  App Store Connect > App Information > Apple ID
//                                 (the number after "id" in the listing's URL).
//                                 Filled: 6801558369 is intori's.
//   APP_ANALYTICS_PROVIDER_TOKEN  App Store Connect > App Analytics > Campaigns
//                                 > Generate Campaign Link, the "pt" value. It
//                                 lets App Analytics attribute installs to this
//                                 website. Filled: 129187622 is Tuum's.
//
// Every link carries ?pt=...&ct=<surface>&mt=8. If the token is ever set back
// to the "000000" placeholder, appStoreUrl() returns the plain listing link,
// never a link carrying a fake token.
export const APP_STORE_ID = '6801558369'
export const APP_ANALYTICS_PROVIDER_TOKEN: string = '129187622'

const PLACEHOLDER_PROVIDER_TOKEN = '000000'

// Build-time assertion (this module loads during `next build`, when /faq is
// prerendered): a pasted "pt=123456", a trailing space or a whole campaign URL
// would otherwise ship as a broken link.
if (!/^[A-Za-z0-9_-]+$/.test(APP_ANALYTICS_PROVIDER_TOKEN)) {
  throw new Error(
    `APP_ANALYTICS_PROVIDER_TOKEN must be only the "pt" value from App Store Connect, got ${JSON.stringify(APP_ANALYTICS_PROVIDER_TOKEN)}`,
  )
}

// The bare listing, with no campaign parameters.
export const APP_STORE_LISTING_URL = `https://apps.apple.com/us/app/intori/id${APP_STORE_ID}`

// Apple's official "Download on the App Store" badge (en-US, black, unmodified,
// from Apple's badge service). Black reads best on the site's cream surfaces,
// including the footer. Per Apple's App Store Marketing Guidelines it renders
// at least 40px tall, never stretched, recolored or outlined, with clear space
// of a quarter of its height on every side. The alt text is the badge's words.
export const APP_STORE_BADGE = '/brand/app-store-badge-black.svg'
export const APP_STORE_BADGE_ALT = 'Download on the App Store'

// True once a real provider token has replaced the placeholder.
export const HAS_APP_ANALYTICS_TOKEN = APP_ANALYTICS_PROVIDER_TOKEN !== PLACEHOLDER_PROVIDER_TOKEN

// One "ct" campaign token per surface, so App Analytics can tell a hero tap
// from a footer tap from a FAQ tap.
export type AppStoreSurface =
  | 'website' // homepage buttons (hero and the closing section)
  | 'website-header' // "Get the app" in the site header
  | 'website-qr' // the desktop QR code beside the hero button
  | 'website-footer' // the footer link
  | 'faq' // iPhone availability answer
  | 'faq-pricing'
  | 'picks' // the button on the things-to-do pages
  | 'family-wilmington'
  | 'family-atlanta'
  | 'picks-rdu-saturday'
  | 'picks-rdu-winter'
  | 'family-screen' // the Get intori step on /family-screen
  | 'family-screen-qr'
  | 'picks-atl-winter'
  | 'picks-orl-winter'
  | 'picks-tpa-winter'

export function appStoreUrl(ct: AppStoreSurface = 'website'): string {
  if (!HAS_APP_ANALYTICS_TOKEN) return APP_STORE_LISTING_URL
  return `${APP_STORE_LISTING_URL}?pt=${APP_ANALYTICS_PROVIDER_TOKEN}&ct=${ct}&mt=8`
}

// The single iPhone switch that the homepage buttons, the header, the footer,
// the FAQ, the QR code and the Smart App Banner all read, so no two surfaces
// can disagree about whether iPhone is available.
//
//   'appstore' -> "Download on the App Store" leads, every iPhone link opens
//                 the listing, and Safari on iPhone shows the Smart App Banner
//   'none'     -> the web app leads, iPhone is a quiet non-clickable
//                 "coming soon" chip, and no App Store link renders anywhere
//
// Release day, 2026-10: flipped to 'appstore'. 'none' stays as the kill switch.
export type IosChannel = 'appstore' | 'none'

export const IOS_CHANNEL: IosChannel = 'appstore'

// Homepage headline variant, staged by configuration.
//
// 'forward' (the default) ships the locked tagline, "Something to look forward
// to." On its own that line makes no cadence promise, so it carries no supply
// dependency and is safe to serve to everyone.
//
// 'weekly' adds the second sentence, "Every week." THAT is the cadence claim.
// Do NOT enable 'weekly' until the app actually guarantees a populated item for
// every household every week; without that guarantee the headline is a claim
// the product cannot keep.
//
// 'decided' keeps the previous "Tonight, decided." headline available.
export type HeroVariant = 'forward' | 'weekly' | 'decided'

function resolveHeroVariant(): HeroVariant {
  const configured = process.env.NEXT_PUBLIC_HERO_VARIANT
  if (configured === 'weekly') return 'weekly'
  if (configured === 'decided') return 'decided'
  return 'forward'
}

export const HERO_VARIANT: HeroVariant = resolveHeroVariant()

export const WORLD_APP_URL =
  'https://world.org/mini-app?app_id=app_263f86463869627f1183badc977e21a3'

// Legacy Farcaster frame launcher — retained for reference, not surfaced as a
// primary or secondary CTA on consumer marketing surfaces.
export const FARCASTER_FRAME_URL =
  'https://warpcast.com/~/frames/launch?domain=frame.intori.co'

export const RALEIGH_SATURDAY_CAMPAIGN = { web: 'guide_rdu_sat', appStore: 'picks-rdu-saturday' } as const
export const RALEIGH_WINTER_CAMPAIGN = { web: 'guide_rdu_winter', appStore: 'picks-rdu-winter' } as const
export const FAQ_PRICING_CAMPAIGN = { web: 'faq_pricing', appStore: 'faq-pricing' } as const
export const FAMILY_SCREEN_CAMPAIGN = { web: 'family_screen', appStore: 'family-screen' } as const
export const ATLANTA_WINTER_CAMPAIGN = { web: 'guide_atl_winter', appStore: 'picks-atl-winter' } as const
export const ORLANDO_WINTER_CAMPAIGN = { web: 'guide_orl_winter', appStore: 'picks-orl-winter' } as const
export const TAMPA_WINTER_CAMPAIGN = { web: 'guide_tpa_winter', appStore: 'picks-tpa-winter' } as const
export type GuideCampaign =
  | { web: 'family_wilmington'; appStore: 'family-wilmington' }
  | { web: 'family_atlanta'; appStore: 'family-atlanta' }
  | typeof FAQ_PRICING_CAMPAIGN
  | typeof RALEIGH_SATURDAY_CAMPAIGN
  | typeof RALEIGH_WINTER_CAMPAIGN
  | typeof FAMILY_SCREEN_CAMPAIGN
  | typeof ATLANTA_WINTER_CAMPAIGN
  | typeof ORLANDO_WINTER_CAMPAIGN
  | typeof TAMPA_WINTER_CAMPAIGN

export function guideWebUrl(campaign: GuideCampaign) {
  const url = new URL(APP_URL)
  url.searchParams.set('utm_source', 'intori_com')
  url.searchParams.set('utm_campaign', campaign.web)
  return url.href
}

export const PRODUCT_DEFINITION = IOS_CHANNEL === 'appstore'
  ? 'intori is an iPhone and web app that finds things to do near you and adds the plans you choose to the calendar you already use.'
  : 'intori is a web app that finds things to do near you and helps you put the plans you choose on your calendar.'
