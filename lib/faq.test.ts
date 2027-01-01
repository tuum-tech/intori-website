import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { APP_STORE_LISTING_URL, APP_URL, IOS_CHANNEL } from './appLinks'
import { FAQ } from './faq'
import { faqJsonLd } from './structuredData'

test('the pricing answer gives its own routes and preserves the existing badge campaign', () => {
  const entries = FAQ.filter(item => item.trialLinks)
  assert.equal(entries.length, 1)
  const item = entries[0]
  assert.match(item.question, /What does intori cost/)
  const links = item.trialLinks!
  const web = new URL(links.web)
  assert.equal(web.origin, APP_URL)
  assert.equal(web.pathname, '/')
  assert.equal(web.searchParams.get('utm_source'), 'intori_com')
  assert.equal(web.searchParams.get('utm_campaign'), 'faq_pricing')
  if (IOS_CHANNEL === 'appstore') {
    const store = new URL(links.iphone!)
    assert.equal(store.origin + store.pathname, APP_STORE_LISTING_URL)
    assert.equal(store.searchParams.get('ct'), 'faq-pricing')
    const badge = FAQ.find(item => item.link?.badge)
    assert.equal(new URL(badge!.link!.href).searchParams.get('ct'), 'faq')
  } else {
    assert.equal(links.iphone, undefined)
  }
  const answer = faqJsonLd().mainEntity.find(entry => entry.name === item.question)
  assert.equal(answer?.acceptedAnswer.text, item.answer.join(' '))
})

test('the Android answer identifies the platform even when quoted on its own', () => {
  const android = FAQ.find(item => item.question === 'Is there an Android app?')!
  assert.match(android.answer[0], /^There is no separate Android app\./)
  assert.match(android.answer[0], /browser at app\.intori\.co/)
  assert.doesNotMatch(android.answer[0], /not yet|coming soon|iPhone/i)
  const schema = faqJsonLd().mainEntity.find(entry => entry.name === android.question)
  assert.equal(schema?.acceptedAnswer.text, android.answer.join(' '))
  if (IOS_CHANNEL === 'appstore') {
    const iphone = FAQ.find(item => item.question === 'Is there an iPhone app?')!
    assert.match(iphone.answer[0], /on the App Store for iPhone/)
  }
})
