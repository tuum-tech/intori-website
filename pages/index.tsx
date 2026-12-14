import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import Image from 'next/image'
import Link from 'next/link'
import { getSession } from "next-auth/react"
import FamilyScreenWeek from '@/components/FamilyScreenWeek'
import { MarketingFooter, MarketingHeader } from '@/components/MarketingChrome'
import { JsonLd, SeoHead } from '@/lib/seo'
import { applicationJsonLd, organizationJsonLd } from '@/lib/structuredData'
import { APP_STORE_BADGE, APP_STORE_BADGE_ALT, APP_URL, IOS_CHANNEL, PRODUCT_DEFINITION, appStoreUrl } from '@/lib/appLinks'
import { appStoreQr, type AppStoreQr } from '@/lib/appStoreQr'
import { siteSeason, type SiteSeason } from '@/lib/season'
import { currentScreen, type Screen, type ScreenSlot } from '@/lib/screens'
import { RALEIGH_GUIDE_PATH } from '@/lib/raleighGuides'

import styles from './index.module.css'

// The trial sample in Pricing is a real date: today plus 21 days, in the
// household's likely zone, so the page never shows a date that has passed.
// Calendar-day arithmetic on the New York date, so a daylight saving change
// inside the 21 days cannot shift the label by a day.
function trialSampleLabel(now = new Date()): string {
  const [month, day, year] = now
    .toLocaleDateString('en-US', { timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric' })
    .split('/')
    .map(Number)
  const end = new Date(Date.UTC(year, month - 1, day + 21))
  return end.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export const getServerSideProps = (async (context) => {
  const session = await getSession(context)

  if (session?.user?.fid) {
    return {
      redirect: {
        permanent: false,
        destination: "/dashboard"
      }
    }
  }

  return {
    props: {
      qr: await appStoreQr(),
      trialEnds: trialSampleLabel(),
      season: siteSeason(),
      screens: {
        hero: currentScreen(DATED_SCREENS.hero),
        keep: currentScreen(DATED_SCREENS.keep),
        calendar: currentScreen(DATED_SCREENS.calendar),
      },
    },
  }
}) satisfies GetServerSideProps<{
  qr: AppStoreQr | null
  trialEnds: string
  season: SiteSeason
  screens: Record<keyof typeof DATED_SCREENS, Screen>
}>

// App screens: the App Store shoot of the redesigned app (Build 28, production,
// Mon Dec 14 2026, Raleigh, 9:41), in public/brand/app-2026-12-14. Who and the
// playground sheet print no date. The screens that print a date are in
// DATED_SCREENS below, each with the moment it goes out of date and an undated
// frame from the same shoot that takes its place from then (lib/screens.ts).
// Home (Mon Dec 14), Week (Dec 14 to 20) and the receipt (Sun Dec 20) give way
// at midnight New York time on Mon Dec 21, until the next shoot.
const DEC_21 = new Date('2026-12-21T05:00:00Z')
const DATED_SCREENS = {
  // The hero phone, in front of the family's week.
  hero: {
    dated: {
      src: '/brand/app-2026-12-14/01-home.jpg',
      alt: 'intori Today for Monday, December 14 in Raleigh: the John Chavis Memorial Park playground held for today, with Choose a time, and the NC Chinese Lantern Festival at 6 PM, added to the calendar',
      until: DEC_21,
    },
    undated: {
      src: '/brand/app-2026-12-14/06-outdoors.jpg',
      alt: 'intori Outdoors in Raleigh: John Chavis Memorial Park today, good hours 3 PM to 6 PM, with Hold, and more ideas for any time today: Hunt Rain Garden, free, and Barkyard: Smalls',
    },
  },
  // Step 3, Keep the ones you will go to.
  keep: {
    dated: {
      src: '/brand/app-2026-12-14/05-receipt.jpg',
      alt: 'intori confirming Raleigh Little Theatre’s Cinderella, Sunday, December 20 at 11:30 AM, is on Apple Calendar, with Bring someone along and Remind me',
      until: DEC_21,
    },
    undated: {
      src: '/brand/app-2026-12-14/07-held.jpg',
      alt: 'intori details for the John Chavis Memorial Park playground: today, good hours 3 PM to 6 PM, 65 to 66°F, a 24% chance of rain and wind up to 12 mph, held, with Choose a time',
    },
  },
  // The calendar section, Make plans on the calendar you already use.
  calendar: {
    dated: {
      src: '/brand/app-2026-12-14/03-week.jpg',
      alt: 'intori Week for December 14 to 20: the NC Chinese Lantern Festival on Monday, North Carolina at NC State on Tuesday, Mark Curry at Raleigh Improv on Thursday and Raleigh Little Theatre’s Cinderella on Sunday on the calendar, with more games to add',
      until: DEC_21,
    },
    undated: {
      src: '/brand/app-2026-12-14/08-market.jpg',
      alt: 'intori details for Midtown Makers Market: tomorrow, 5 PM to 7:30 PM, a craft market for all ages, with Add to calendar',
    },
  },
} satisfies Record<string, ScreenSlot>
const SCREEN = { width: 1080, height: 2346 }

// Six live lanes in two groups. "Near you" lanes are found from the saved area
// and checked against the date and the forecast; "Follow" lanes come from the
// teams, shows and artists a household follows. Food is last in its group and
// never leads the page.
//
// Lane words only. Helper product names never appear on a marketing surface,
// and neither does the word "helper".
type Lane = {
  id: string
  kicker: string
  title: string
  body: string
  image: string
  alt: string
  tint: string
  isNew?: boolean
}

const NEAR_YOU: Lane[] = [
  {
    id: 'outings',
    kicker: 'Outings',
    title: 'Story time, festivals, family shows.',
    body: 'Library programs, museum days, fun runs and family shows near you, each with the date, the place, and who it suits.',
    image: '/brand/lanes/outings-museum-day.jpg',
    alt: 'A mother and her son looking up at a giant dinosaur skull in a museum, against a lilac backdrop',
    tint: styles.artOutings,
    isNew: true,
  },
  {
    id: 'outdoors',
    kicker: 'Outdoors',
    title: 'Good hours for the park.',
    body: 'Parks, playgrounds, trails and beaches close to home, with the hours the forecast looks good.',
    image: '/brand/lanes/outdoors-playground-door.jpg',
    alt: 'A father pushing his laughing daughter on a rope swing against a teal backdrop',
    tint: styles.artOutdoors,
    isNew: true,
  },
  {
    id: 'food',
    kicker: 'Food',
    title: 'Dinner that fits the plan.',
    body: 'Headed to a game or a show? A few places nearby that suit who is coming, and a few good spots close to home.',
    image: '/brand/lanes/food-table-for-four.jpg',
    alt: 'A mother and two children passing a big bowl of pasta around a pink table',
    tint: styles.artFood,
  },
]

const FOLLOWED: Lane[] = [
  {
    id: 'sports',
    kicker: 'Sports',
    title: 'Every game worth watching.',
    body: 'Follow your team and put the season on your calendar. Where to watch, and scores hidden until you are ready.',
    image: '/brand/lanes/sports-game-day-dad.jpg',
    alt: 'A father and his son leaping with a foam finger and a ball against an orange backdrop',
    tint: styles.artSports,
  },
  {
    id: 'shows',
    kicker: 'Shows',
    title: 'Know the night it comes back.',
    body: 'New seasons and premieres for the shows you watch together, and where they are streaming.',
    image: '/brand/lanes/shows-movie-night.jpg',
    alt: 'A mother and daughter sharing a blanket and a giant bowl of popcorn on a mint sofa',
    tint: styles.artWatch,
  },
  {
    id: 'music',
    kicker: 'Music',
    title: 'The show in town, in time to go.',
    body: 'Artists you love playing near you, and when tickets go on sale, while there is still time to plan.',
    image: '/brand/lanes/music-singer.jpg',
    alt: 'A woman in sunglasses and a sequined top singing into a microphone against a lilac backdrop',
    tint: styles.artMusic,
  },
]

// Holiday season (through Dec 31, lib/season.ts): Outings wears the app's
// tree-lighting picture and names the holiday outings families look for.
const HOLIDAY_OUTINGS: Partial<Lane> = {
  title: 'Tree lightings, parades, Santa.',
  body: 'Tree lightings, holiday markets, parades and visits with Santa near you, each with the date, the place, and who it suits.',
  image: '/brand/lanes/outings-lights-on.jpg',
  alt: 'A mother and her two daughters in knit hats and scarves looking up at a glowing paper lantern against a starry blue backdrop',
}

function nearYouLanes(holiday: boolean): Lane[] {
  return holiday ? [{ ...NEAR_YOU[0], ...HOLIDAY_OUTINGS }, ...NEAR_YOU.slice(1)] : NEAR_YOU
}

// Strip and dot order: the two new lanes first, Food last.
function allLanes(nearYou: Lane[]): Lane[] {
  return [nearYou[0], nearYou[1], ...FOLLOWED, nearYou[2]]
}

// One share card per season (lib/season.ts); the rest of the year, the
// default card from lib/seo.tsx (og-forward-v9). New art always ships at a new
// filename, per lib/seo.tsx.
const SEASON_OG: Record<Exclude<SiteSeason, null>, { image: string; alt: string }> = {
  // Same layout as og-forward-v9, with holiday pictures on Outings and Outdoors.
  holiday: {
    image: '/og/og-holiday-v10.jpg',
    alt: 'intori card reading Something to look forward to, with tiles for Outings, Outdoors, Sports, Shows, Music and Food',
  },
  // The App Store search image's look: a January week, Wednesday 6 to Sunday 10.
  'new-calendar': {
    image: '/og/og-new-calendar-v11.jpg',
    alt: 'intori card reading New calendar for 2027? Fill it with things to do, over a week from Wednesday 6 to Sunday 10 with a plan pictured on each day',
  },
}
const DEFAULT_OG_ALT = 'intori card reading Something to look forward to, with tiles for Outings, Outdoors, Sports, Shows, Music and Food'

// A step shows a fixed screen, or one of DATED_SCREENS chosen for today.
type Step = { title: string; body: string } & ({ image: string; alt: string } | { screen: keyof typeof DATED_SCREENS })

const STEPS: Step[] = [
  {
    title: 'Tell intori who is coming.',
    body: 'Choose just you, the two of you, or your family. Star what you look forward to, from games to outings, and the teams you follow.',
    image: '/brand/app-2026-12-14/04-who.jpg',
    alt: 'intori setup asking Who am I planning for?, with Just me, Two of us chosen, and Family',
  },
  {
    title: 'A few good picks, with the reason.',
    body: 'Home shows your week near you, one pick on top and a few under it. Each says when, where, and why it fits.',
    image: '/brand/app-2026-12-14/02-detail.jpg',
    alt: 'intori details for the John Chavis Memorial Park playground: today, good hours 3 PM to 6 PM, 65 to 66°F, a 24% chance of rain and wind up to 12 mph, with Hold the day',
  },
  {
    title: 'Keep the ones you will go to.',
    body: 'Add a plan to your calendar, or save it and add it anytime from Week. intori can remind you before it.',
    screen: 'keep',
  },
]

const WHY_CARDS = [
  {
    title: 'A few picks, then done.',
    body: 'A short list, each with a reason. No feed to scroll.',
  },
  {
    title: 'Alerts you will want.',
    body: 'Before something you added, or a new date from something you follow. Never overnight.',
  },
  {
    title: 'Better every week.',
    body: 'Every add, every save and every “Not for me” teaches intori what fits.',
  },
  {
    title: 'No ads. Nothing sold.',
    body: 'You pay for intori, so you are the customer, not the product.',
  },
]

const INCLUDES = [
  'Fresh picks near you, each with the reason it fits',
  'Save the plans you choose, put them on your calendar, and get a reminder when you want one',
  'Alerts when a team, show, or artist you follow gets a new date',
  'No ads, ever',
]

// Staged iOS CTA, driven entirely by IOS_CHANNEL in lib/appLinks.ts.
//
//   'appstore' -> Apple's "Download on the App Store" badge is primary, the web is a quiet link
//   'none'     -> web is primary, iPhone is a quiet non-clickable status chip
//
// The iPhone app offers Sign in with Apple, Apple Calendar adds, and
// lock-screen reminders. The web stays one
// link away for anyone on Android or a laptop, and on desktop a QR code sits
// beside the badge, since the badge alone cannot install anything there. The
// code is ink straight on the cream, its ink the same height as the badge; the
// SVG's own quiet zone is pulled out of the layout by --qr-scale (see .qrCode).
function AppCtas({ qr }: { qr?: AppStoreQr | null }) {
  if (IOS_CHANNEL === 'appstore') {
    return (
      <div className={styles.ctaStack}>
        <div className={styles.ctaRow}>
          <a
            href={appStoreUrl('website')}
            className={styles.badgeLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image src={APP_STORE_BADGE} alt={APP_STORE_BADGE_ALT} width={120} height={40} priority />
          </a>
          {qr && (
            <div className={styles.qr}>
              <span
                className={styles.qrCode}
                style={{ '--qr-scale': qr.scale } as React.CSSProperties}
                role="img"
                aria-label="QR code that opens intori on your iPhone"
                dangerouslySetInnerHTML={{ __html: qr.svg }}
              />
              <span className={styles.qrLabel}>Scan with your iPhone camera</span>
            </div>
          )}
        </div>
        <a
          href={APP_URL}
          className={styles.btnText}
          target="_blank"
          rel="noopener noreferrer"
        >
          Or use intori in your browser
        </a>
      </div>
    )
  }

  return (
    <div className={styles.ctaRow}>
      <a
        href={APP_URL}
        className={styles.btnPrimary}
        target="_blank"
        rel="noopener noreferrer"
      >
        Start on the web
      </a>
      <span className={styles.chipQuiet}>
        <span className={styles.chipDot} aria-hidden="true" />
        iPhone app coming soon
      </span>
    </div>
  )
}

function Phone({ src, alt, priority = false, className = '' }: { src: string; alt: string; priority?: boolean; className?: string }) {
  return (
    <div className={`${styles.phone} ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={SCREEN.width}
        height={SCREEN.height}
        sizes="(max-width: 640px) 250px, 320px"
        className={styles.phoneShot}
        priority={priority}
      />
    </div>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12.5 9.5 18 20 6.5" />
    </svg>
  )
}

function LaneCard({ lane }: { lane: Lane }) {
  return (
    <article id={lane.id} tabIndex={-1} className={`${styles.laneCard} ${lane.tint}`}>
      <div className={styles.laneArt}>
        <Image
          src={lane.image}
          alt={lane.alt}
          fill
          sizes="(max-width: 900px) 100vw, 360px"
          className={styles.todayArtImage}
        />
      </div>
      <p className={styles.todayKicker}>
        <span className={styles.laneMark} aria-hidden="true" />
        {lane.kicker}
        {lane.isNew && <span className={styles.newTag}>New</span>}
      </p>
      <h3 className={styles.laneTitle}>{lane.title}</h3>
      <p className={styles.laneBody}>{lane.body}</p>
    </article>
  )
}

export default function HomePage({ qr, trialEnds, season, screens }: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const holiday = season === 'holiday'
  const og = season ? SEASON_OG[season] : null
  const nearYou = nearYouLanes(holiday)
  const lanes = allLanes(nearYou)
  return (
    <>
      <SeoHead
        title="intori | Find things to do and add them to your calendar"
        description={PRODUCT_DEFINITION}
        canonicalPath="/"
        {...(og ? { ogImage: og.image } : {})}
        ogImageAlt={og ? og.alt : DEFAULT_OG_ALT}
      />
      <JsonLd id="organization" data={organizationJsonLd()} />
      <JsonLd id="application" data={applicationJsonLd()} />

      <div className={styles.page}>

        <MarketingHeader />

        <main>
          <header className={styles.heroSection}>
            <div className={`${styles.container} ${styles.heroCentered}`}>
              {season === 'new-calendar' && (
                <a href="#calendar" className={styles.heroSeason}>New calendar for 2027?</a>
              )}
              <h1 className={styles.heroPull}>
                <span className={styles.heroPullA}>Find things to do. </span>
                <span className={styles.heroPullB}>Put the good ones on your calendar.</span>
              </h1>
              <p className={styles.secSub}>{PRODUCT_DEFINITION}</p>
              <div className={styles.heroCtas}>
                <AppCtas qr={qr} />
              </div>
              <p className={styles.heroTrust}>
                <strong>21 days free, no card needed.</strong> Then $8.99 a month or $59.99 a year if you choose a plan.
              </p>
            </div>
            <div className={`${styles.container} ${styles.showcaseWrap}`}>
              <div className={styles.showcase}>
                <FamilyScreenWeek compact rail season={season} className={styles.showcaseScreen} />
                <Phone
                  src={screens.hero.src}
                  alt={screens.hero.alt}
                  priority
                  className={styles.showcasePhone}
                />
              </div>
            </div>
            <div className={styles.container}>
              <nav className={styles.laneStrip} aria-label="What intori watches for">
                {lanes.map((lane) => (
                  <a key={lane.id} href={`#${lane.id}`} className={`${styles.laneChip} ${lane.tint}`}>
                    <span className={styles.laneChipImg}>
                      <Image src={lane.image} alt="" fill sizes="40px" className={styles.todayArtImage} />
                    </span>
                    {lane.kicker}
                    {lane.isNew && <span className={styles.newDot}>New</span>}
                  </a>
                ))}
              </nav>
            </div>
          </header>

          <section id="what-it-watches" className={styles.todaySection}>
            <div className={styles.container}>
              <div className={styles.secHead}>
                <h2 className={styles.secTitle}>Six things intori watches for</h2>
                <p className={styles.secSub}>
                  Turn on the ones you enjoy. intori does the looking.
                </p>
              </div>

              <div className={styles.laneGroup}>
                <div className={styles.laneGroupHead}>
                  <h3 className={styles.laneGroupTitle}>Near you, this week</h3>
                  <p className={styles.laneGroupSub}>Found from your area, and checked against the date and the forecast.</p>
                </div>
                <div className={styles.laneGrid}>
                  {nearYou.map((lane) => <LaneCard key={lane.id} lane={lane} />)}
                </div>
              </div>

              <div className={styles.laneGroup}>
                <div className={styles.laneGroupHead}>
                  <h3 className={styles.laneGroupTitle}>From what you follow</h3>
                  <p className={styles.laneGroupSub}>Follow a team, a show, or an artist. The dates come to you.</p>
                </div>
                <div className={styles.laneGrid}>
                  {FOLLOWED.map((lane) => <LaneCard key={lane.id} lane={lane} />)}
                </div>
              </div>

              <p className={styles.laneFine}>
                What intori finds near you depends on your area. See who intori reads on
                the <Link href="/sources">Sources</Link> page.
                Looking for a weekend plan? <Link href={RALEIGH_GUIDE_PATH}>See things to do with kids in Raleigh–Durham</Link>.
              </p>
            </div>
          </section>

          <section id="how" className={styles.howSection}>
            <div className={styles.container}>
              <div className={styles.secHead}>
                <h2 className={styles.secTitle}>Set it up once. It keeps looking for you.</h2>
                <p className={styles.secSub}>
                  No feed to scroll, no searching, nothing to type.
                </p>
              </div>
              <ol className={styles.steps}>
                {STEPS.map((step, i) => (
                  <li key={step.title} className={styles.step}>
                    <Phone {...('screen' in step ? screens[step.screen] : { src: step.image, alt: step.alt })} className={styles.phoneSmall} />
                    <p className={styles.stepNum} aria-hidden="true">{i + 1}</p>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.stepBody}>{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className={styles.wedgeSection}>
            <div className={styles.container}>
              <p className={styles.wedgeBody}>
                intori keeps looking for plans you might want, from Saturday story time to your
                team&rsquo;s next game. Add the ones you choose beside everything already on your calendar.
              </p>
              <div className={styles.wedgeDemo}>
                <div className={styles.demoCol}>
                  <h3 className={styles.demoColTitle}>Already on the calendar</h3>
                  <div className={styles.demoRow}><time>Mon</time>Soccer practice, 4:00</div>
                  <div className={styles.demoRow}><time>Tue</time>Dentist, both kids</div>
                  <div className={styles.demoRow}><time>Wed</time>Parent-teacher night</div>
                  <div className={styles.demoRow}><time>Thu</time>&hellip;still open</div>
                  <div className={styles.demoRow}><time>Sat</time>&hellip;wide open</div>
                  <div className={styles.demoRow}><time>Sun</time>&hellip;also open</div>
                </div>
                <div className={styles.demoCol}>
                  <h3 className={styles.demoColTitle}>Found by intori</h3>
                  <div className={styles.demoPick}>
                    <div className={`${styles.demoSwatch} ${styles.swatchSports}`} aria-hidden="true" />
                    <div>
                      <b>Thursday</b>
                      <span>Your team plays at 8:15, on the road</span>
                    </div>
                  </div>
                  <div className={styles.demoPick}>
                    <div className={`${styles.demoSwatch} ${styles.swatchOutings}`} aria-hidden="true" />
                    <div>
                      <b>Saturday, 10:15 AM</b>
                      <span>Free story time at the library, for little ones</span>
                    </div>
                  </div>
                  <div className={styles.demoPick}>
                    <div className={`${styles.demoSwatch} ${styles.swatchOutdoors}`} aria-hidden="true" />
                    <div>
                      <b>Sunday</b>
                      <span>Good hours at the playground, 10 to 4</span>
                    </div>
                  </div>
                  <div className={styles.demoPick}>
                    <div className={`${styles.demoSwatch} ${styles.swatchWatch}`} aria-hidden="true" />
                    <div>
                      <b>Next Wednesday</b>
                      <span>The show you watch together is back</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="calendar" className={styles.calSection}>
            <div className={`${styles.container} ${styles.calGrid}`}>
              <div>
                <h2 className={styles.calTitle}>Make plans on the calendar you already use.</h2>
                <p className={styles.calSub}>
                  Add a dated pick to your iPhone calendar and see it in intori&rsquo;s Week.
                  For a flexible plan, hold the day and choose a time later.
                </p>
                <p className={styles.calFine}>
                  On iPhone, intori uses permission to add events. Your existing events stay private.
                  Use Google Calendar or a family screen like Skylight?{" "}
                  <Link href="/family-screen" className={styles.worksWithLink}>Connect it from Week</Link>.
                </p>
              </div>
              <div className={styles.calVisual}>
                <Phone src={screens.calendar.src} alt={screens.calendar.alt} className={styles.phoneSmall} />
              </div>
            </div>
          </section>

          <section id="why" className={styles.trustSection}>
            <div className={styles.container}>
              <div className={styles.secHead}>
                <h2 className={styles.secTitle}>Built to give you time back</h2>
              </div>
              <div className={styles.whyGrid}>
                {WHY_CARDS.map((card) => (
                  <div key={card.title} className={styles.trustCard}>
                    <div className={styles.trustTick} aria-hidden="true"><CheckIcon /></div>
                    <h3 className={styles.trustTitle}>{card.title}</h3>
                    <p className={styles.trustBody}>{card.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Pricing. Amounts mirror src/config/stripeSubscriptionPlans.ts in the
              app repo: 899 monthly, 5_999 annual. The trial starts when
              onboarding completes; see the app's resolveAccountAccessVerdict. */}
          <section id="pricing" className={styles.priceSection}>
            <div className={styles.container}>
              <div className={styles.secHead}>
                <h2 className={styles.secTitle}>Twenty-one days, then you decide</h2>
                <p className={styles.secSub}>
                  Your 21 days start when you finish setup, not when you sign up. The app
                  shows you the real date.
                </p>
                <p className={styles.priceSample}>
                  <span className={styles.priceSampleLabel}>Finish setup today</span>
                  Full access until {trialEnds}.
                </p>
              </div>

              <div className={styles.includes}>
                <h3 className={styles.includesTitle}>Every plan includes</h3>
                <ul className={styles.includesList}>
                  {INCLUDES.map((item) => (
                    <li key={item}>
                      <span className={styles.includesTick} aria-hidden="true"><CheckIcon /></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.priceGrid}>
                <div className={styles.priceCard}>
                  <p className={styles.pricePlan}>Monthly</p>
                  <p className={styles.priceAmount}>
                    $8.99<span className={styles.pricePer}>/month</span>
                  </p>
                  <p className={styles.priceNote}>
                    Cancel any time. You keep access through the period you have already
                    paid for.
                  </p>
                </div>
                <div className={`${styles.priceCard} ${styles.priceCardFeature}`}>
                  <p className={styles.pricePlan}>
                    Annual
                    <span className={styles.priceTag}>Save 44%</span>
                  </p>
                  <p className={styles.priceAmount}>
                    $59.99<span className={styles.pricePer}>/year</span>
                  </p>
                  <p className={styles.priceNote}>$5 a month. Save 44% compared with paying monthly for a year.</p>
                </div>
              </div>

              <p className={styles.priceFine}>
                No card up front, and nothing charges itself when the 21 days are up.
                On the web, choose a plan with at least 48 hours left and your first
                charge waits until your free days end. Cancel before then and you
                won&rsquo;t be charged. With less time left, web billing starts today.
                On iPhone, Apple bills when you confirm your purchase.
              </p>

              <div className={styles.priceLapse}>
                <h3 className={styles.priceLapseTitle}>If you stop paying</h3>
                <p className={styles.priceLapseBody}>
                  Everything you saved stays in intori and on your calendar, and the
                  reminders you set for it still come. New picks, new saves, calendar
                  adds, date updates and ticket alerts pause until you choose a plan again.
                </p>
              </div>
            </div>
          </section>

          <section id="start" className={styles.convertSection}>
            <div className={styles.container}>
              <div className={styles.convertLanes} aria-hidden="true">
                {lanes.map((lane) => (
                  <span key={lane.id} className={`${styles.laneMark} ${lane.tint}`} />
                ))}
              </div>
              <h2 className={styles.convertTitle}>Your first pick is a few minutes away.</h2>
              <p className={styles.convertSub}>
                {IOS_CHANNEL === 'appstore'
                  ? <>Download intori, sign in with Apple, and choose what you enjoy. intori takes it from there.</>
                  : <>intori works on the web today. The iPhone app is next, and the button below will say so the moment it&rsquo;s real.</>}
              </p>
              <div className={styles.convertCtas}>
                <AppCtas qr={qr} />
              </div>
              <p className={styles.convertNote}>
                21 days free, starting when you finish setup. Then $8.99 a month or $59.99
                a year. <a href="#pricing" className={styles.convertNoteLink}>See what happens if you stop paying</a>.
              </p>
            </div>
          </section>

          <MarketingFooter />
        </main>
      </div>
    </>
  )
}
