import type { NextPage } from "next"
import Image from "next/image"

import { MarketingFooter, MarketingHeader } from "@/components/MarketingChrome"
import { FAQ } from "../lib/faq"
import { JsonLd, SeoHead } from "@/lib/seo"
import { faqJsonLd } from "@/lib/structuredData"
import styles from "./index.module.css"

const FaqPage: NextPage = () => {
  return (
    <>
      <SeoHead
        title="intori FAQ | Pricing, calendar setup, and local picks"
        description="Questions about intori, what it watches for, how the calendar works, what it costs, and how the free trial starts."
        canonicalPath="/faq"
        ogImageAlt="intori FAQ preview"
      />
      <JsonLd id="faq" data={faqJsonLd()} />

      <div className={styles.page}>
        <MarketingHeader />

        <main>
          <section className={styles.faqSection}>
            <div className={styles.container}>
              <div className={styles.faqHero}>
                <p className={styles.heroEyebrow}>Questions</p>
                <h1 className={styles.faqHeading}>FAQ</h1>
                <p className={styles.faqIntro}>
                  A simple guide to intori, what it watches for, how the calendar works, and what it costs.
                </p>
              </div>

              <div className={styles.faqList}>
                {FAQ.map((item, index) => (
                  <details key={item.question} className={styles.faqItem} open={index === 0}>
                    <summary className={styles.faqQuestion}>{item.question}</summary>
                    <div className={styles.faqAnswer}>
                      {item.answer.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      {item.bullets && (
                        <ul>
                          {item.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                      {item.trialLinks && (
                        <p className={styles.trialLinks}>
                          Ready to try intori?{" "}
                          {item.trialLinks.iphone ? (
                            <>
                              <a href={item.trialLinks.iphone}>Get the iPhone app on the App Store</a>
                              {" or "}
                              <a href={item.trialLinks.web}>open intori on the web</a>.
                            </>
                          ) : (
                            <a href={item.trialLinks.web}>Open intori on the web.</a>
                          )}
                        </p>
                      )}
                      {item.link && (
                        <p className={styles.faqAction}>
                          <a
                            href={item.link.href}
                            className={item.link.badge ? `${styles.badgeLink} ${styles.badgeLinkSmall}` : styles.faqLink}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {item.link.badge ? (
                              <Image src={item.link.badge} alt={item.link.label} width={120} height={40} />
                            ) : (
                              item.link.label
                            )}
                          </a>
                        </p>
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <MarketingFooter />
        </main>
      </div>
    </>
  )
}

export default FaqPage
