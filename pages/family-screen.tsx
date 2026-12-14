import type { GetStaticProps, InferGetStaticPropsType } from "next"
import Image from "next/image"
import Link from "next/link"

import FamilyScreenWeek from "@/components/FamilyScreenWeek"
import { MarketingFooter, MarketingHeader } from "@/components/MarketingChrome"
import { APP_STORE_BADGE, APP_STORE_BADGE_ALT, FAMILY_SCREEN_CAMPAIGN, IOS_CHANNEL, appStoreUrl, guideWebUrl } from "@/lib/appLinks"
import { appStoreQr, type AppStoreQr } from "@/lib/appStoreQr"
import { isGiftSeason } from "@/lib/season"
import { SeoHead } from "@/lib/seo"
import styles from "./index.module.css"
import guideStyles from "./family-screen.module.css"

// How a family puts intori on a wall calendar. This is the one page that may
// name another product: Skylight, in factual setup steps only (no logo, no
// device picture, no screenshots of its app, nothing that suggests a
// partnership). Its steps are the options the founder tapped on Oct 29 2026
// ("Subscribed calendar"); Skylight's own help names the same option
// "Calendar URL", so both are given. The same in-app screen offers "Paste
// the URL or mail to:" the frame's own address (founder's screenshots, Oct 29),
// so the email option points to that screen rather than naming an address. Google's note promises only the phone:
// Google's own displays do not show calendars added by URL. Everywhere else the site says "family screen" or
// "wall calendar". The app links here for screen-by-screen steps, so keep the
// path /family-screen stable.

type Guide = { id: string; title: string; note?: string; steps: string[] }

const GUIDES: Guide[] = [
  {
    id: "skylight",
    title: "Skylight",
    steps: [
      "Open the Skylight app and tap My Skylight.",
      "Tap Synced Calendars, then Sync New Calendar.",
      "Choose Subscribed calendar or Calendar URL (the name depends on your app version), paste your intori link, and tap Done.",
      "Or, on that same screen, email your intori link to the address Skylight shows there.",
      "Give it a color, and add it to a label or to the profiles it is for.",
    ],
  },
  {
    id: "other",
    title: "Other wall calendars and family organizers",
    steps: [
      "Most of them can add a calendar by link. Look for Add calendar, then Subscribe, From URL or Calendar URL.",
      "Paste your intori link and save.",
    ],
  },
  {
    id: "google",
    title: "Google Calendar",
    note: "Needs a computer, once. After that it shows on your phone too.",
    steps: [
      "On a computer, open calendar.google.com.",
      "Next to Other calendars, click the plus sign, then From URL.",
      "Paste your intori link and click Add calendar.",
    ],
  },
  {
    id: "apple",
    title: "Apple Calendar",
    steps: [
      "On your iPhone, in Calendars and displays, tap Subscribe in Apple Calendar.",
      "Apple Calendar opens its subscription sheet. Tap Subscribe.",
    ],
  },
]

const SHOWS_UP = [
  "Follow a team, a show or an artist once, and its dates land there all season.",
  "Outings, outdoor plans and places to eat when you choose them, week by week. Nothing else lands there by itself.",
  "Each one with its time, its place and a link to the organizer.",
  "Changes made for you: if a time moves or an organizer cancels, the plan updates on the screen too.",
  "intori never reads the rest of your calendar.",
]

// ISR, so the gift-season greeting turns off on its own (lib/season.ts).
export const getStaticProps: GetStaticProps<{ qr: AppStoreQr | null; gift: boolean }> = async () => ({
  props: { qr: await appStoreQr("family-screen-qr"), gift: isGiftSeason() },
  revalidate: 3600,
})

// Someone who just unwrapped a screen may not have intori yet, so the first
// step gets it: the App Store badge, a QR code on desktop, and the web app
// for Android phones, which many wall-calendar families use.
function GetIntori({ qr }: { qr: AppStoreQr | null }) {
  const web = guideWebUrl(FAMILY_SCREEN_CAMPAIGN)
  if (IOS_CHANNEL !== "appstore") {
    return <a href={web} className={styles.btnText}>Start intori on the web</a>
  }
  return (
    <div className={guideStyles.get}>
      <div className={styles.ctaRow}>
        <a href={appStoreUrl(FAMILY_SCREEN_CAMPAIGN.appStore)} className={styles.badgeLink} target="_blank" rel="noopener noreferrer">
          <Image src={APP_STORE_BADGE} alt={APP_STORE_BADGE_ALT} width={120} height={40} />
        </a>
        {qr && (
          <div className={styles.qr}>
            <span
              className={styles.qrCode}
              style={{ "--qr-scale": qr.scale } as React.CSSProperties}
              role="img"
              aria-label="QR code that opens intori on your iPhone"
              dangerouslySetInnerHTML={{ __html: qr.svg }}
            />
            <span className={styles.qrLabel}>Scan with your iPhone camera</span>
          </div>
        )}
      </div>
      <a href={web} className={styles.btnText}>On Android or a computer? Use intori on the web</a>
    </div>
  )
}

export default function FamilyScreenPage({ qr, gift }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <SeoHead
        title="Add plans to your Skylight or family screen - intori"
        description="New Skylight or wall calendar? Add your intori link once, and the games, shows, concerts and outings you choose show up beside the rest of your week. Steps for Skylight, Google Calendar and Apple Calendar."
        canonicalPath="/family-screen"
        ogImageAlt="intori picks on a family's week"
      />

      <div className={styles.page}>
        <MarketingHeader />

        <main>
          <section className={styles.faqSection}>
            <div className={styles.container}>
              <div className={guideStyles.hero}>
                <div>
                  <p className={styles.heroEyebrow}>{gift ? "New family screen?" : "Family screen"}</p>
                  <h1 className={styles.faqHeading}>Put intori on your family screen</h1>
                  <p className={styles.faqIntro}>
                    Your calendar tells you what you have to do. intori gives you something to look
                    forward to. If your family&apos;s week already lives on a wall calendar, add intori
                    once. The game, the season premiere, the concert and the weekend outing land right
                    beside carpool and practice, where everyone sees them.
                  </p>
                </div>
                <FamilyScreenWeek />
              </div>

              <ol className={guideStyles.steps}>
                <li className={guideStyles.step}>
                  <span className={guideStyles.stepNum} aria-hidden="true">1</span>
                  <div>
                    <h2 className={guideStyles.stepTitle}>Get intori</h2>
                    <p className={guideStyles.stepBody}>
                      Free for 21 days, starting when you finish setup. No card up front.
                    </p>
                    <GetIntori qr={qr} />
                  </div>
                </li>
                <li className={guideStyles.step}>
                  <span className={guideStyles.stepNum} aria-hidden="true">2</span>
                  <div>
                    <h2 className={guideStyles.stepTitle}>Copy your intori link</h2>
                    <p className={guideStyles.stepBody}>
                      In intori, open Week, then Calendars and displays, and copy your private link.
                      The link is private to your family. If it is ever shared by mistake, Reset link makes a new one.
                    </p>
                  </div>
                </li>
                <li className={guideStyles.step}>
                  <span className={guideStyles.stepNum} aria-hidden="true">3</span>
                  <div>
                    <h2 className={guideStyles.stepTitle}>Add it to your screen</h2>
                    <p className={guideStyles.stepBody}>
                      Paste the link where your screen adds a calendar. Find yours below.
                    </p>
                  </div>
                </li>
              </ol>

              <div className={guideStyles.guides}>
                {GUIDES.map((guide) => (
                  <section key={guide.id} id={guide.id} className={guideStyles.guide} aria-labelledby={`${guide.id}-title`}>
                    <h3 id={`${guide.id}-title`} className={guideStyles.guideTitle}>{guide.title}</h3>
                    {guide.note ? <p className={guideStyles.guideNote}>{guide.note}</p> : null}
                    <ol className={guideStyles.guideSteps}>
                      {guide.steps.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  </section>
                ))}
              </div>

              <div className={guideStyles.after}>
                <h2 className={guideStyles.afterTitle}>What shows up</h2>
                <ul className={guideStyles.afterList}>
                  {SHOWS_UP.map((line) => <li key={line}>{line}</li>)}
                </ul>
                <p className={guideStyles.afterNote}>
                  Your screen checks the link on its own schedule, so a new plan appears at its next
                  refresh. Google Calendar checks less often, so there it can take a few hours.
                </p>
              </div>

              <p className={guideStyles.more}>
                More answers are in the <Link href="/faq">FAQ</Link>. Stuck? Write to{" "}
                <a href="mailto:hello@intori.com">hello@intori.com</a> and a real person will help.
              </p>
            </div>
          </section>

          <MarketingFooter />
        </main>
      </div>
    </>
  )
}
