import test from 'node:test'
import assert from 'node:assert/strict'
import { outingDiscovery } from './outingDiscovery'
import { appStoreUrl, guideWebUrl } from './appLinks'

const days = [
  { weekday: 'Friday', date: 'Dec 18', localDate: '2026-12-18', cards: [] },
  { weekday: 'Saturday', date: 'Dec 19', localDate: '2026-12-19', cards: [] },
  { weekday: 'Sunday', date: 'Dec 20', localDate: '2026-12-20', cards: [] },
]
function setup(slug: string, groups = days) {
  return outingDiscovery({ metro: { slug, name: slug }, days: groups })
}

test('control, winter cities outside this pilot, Raleigh, empty inventory and unknown slugs keep defaults', () => {
  for (const slug of ['minneapolis-st-paul', 'tampa-bay', 'orlando', 'raleigh-durham', 'other', 'constructor']) {
    assert.equal(setup(slug), null)
  }
  assert.equal(setup('atlanta', []), null)
})
test('weekend links only target dates rendered by the weekly page', () => {
  assert.deepEqual(setup('wilmington')?.weekend, days.slice(1))
  assert.deepEqual(setup('atlanta', days.slice(2))?.weekend, [days[2]])
  assert.deepEqual(setup('atlanta', [days[0]])?.weekend, [])
})
test('campaigns identify the city on web and iPhone and never imply an automatic calendar addition', () => {
  for (const city of ['atlanta', 'wilmington']) {
    const invite = setup(city)!.invitation
    assert.ok(invite.title.endsWith(city))
    assert.match(invite.body, /choose what to add/)
    const web = new URL(guideWebUrl(invite.campaign))
    assert.equal(web.searchParams.get('utm_source'), 'intori_com')
    assert.equal(web.searchParams.get('utm_campaign'), 'family_' + city)
    const apple = new URL(appStoreUrl(invite.campaign.appStore))
    assert.equal(apple.searchParams.get('ct'), 'family-' + city)
    assert.match(apple.pathname, /6801558369$/)
  }
})
